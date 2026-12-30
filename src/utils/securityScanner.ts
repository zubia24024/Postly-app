/**
 * Prototype client-side confidential information scanner.
 *
 * NOTE: This deterministic pattern-based scanner demonstrates POSTLY's review
 * workflow only. It is NOT production-grade DLP and cannot guarantee detection
 * of every confidential or sensitive detail. Structured as a separate module so
 * a real backend security service can replace it cleanly later.
 */

import type { FlagCategory, FlagSeverity, ScanFinding, ScanResult } from '../types';

interface DetectionRule {
  category: FlagCategory;
  severity: FlagSeverity;
  pattern: RegExp;
  reason: string;
  warning: string;
  redactedPlaceholder: string;
}

const DETECTION_RULES: DetectionRule[] = [
  {
    category: 'API Keys & Tokens',
    severity: 'high',
    pattern:
      /\b(?:sk-(?:live|test|proj)?[A-Za-z0-9_-]{12,}|AIza[0-9A-Za-z_-]{20,}|ghp_[A-Za-z0-9]{20,}|xox[baprs]-[A-Za-z0-9-]{10,}|AKIA[0-9A-Z]{16})\b/g,
    reason: 'Matches the format of a secret API key or cloud access token.',
    warning: 'Exposing tokens on LinkedIn can give unauthorized access to connected accounts.',
    redactedPlaceholder: '[redacted API key]',
  },
  {
    category: 'API Keys & Tokens',
    severity: 'high',
    pattern:
      /\b(?:api[_ -]?key|secret[_ -]?key|access[_ -]?token|auth[_ -]?token|bearer)\s*[:=]\s*['"]?[A-Za-z0-9._-]{8,}['"]?/gi,
    reason: 'Looks like an inline API key or authorization token assignment.',
    warning: 'Remove credentials and rotate the key immediately if it is real.',
    redactedPlaceholder: '[redacted secret token]',
  },
  {
    category: 'Credentials & Passwords',
    severity: 'high',
    pattern:
      /\b(?:password|passwd|pwd|passcode|pin\s*code|temp\s*login|secret\s*code)\s*(?:is|:|=)\s*['"]?[^\s,'"]{4,}['"]?/gi,
    reason: 'Contains text that appears to share a password, PIN, or login credential.',
    warning: 'Never share passwords or temporary login codes in public posts.',
    redactedPlaceholder: '[removed credential]',
  },
  {
    category: 'Email & Contact Info',
    severity: 'high',
    pattern: /\b[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}\b/g,
    reason: 'Contains a direct email address that may be private or invite unwanted outreach.',
    warning: 'Consider removing personal or internal email addresses before posting publicly.',
    redactedPlaceholder: '[private email removed]',
  },
  {
    category: 'Email & Contact Info',
    severity: 'high',
    pattern: /(?:\+?\d{1,3}[\s.-]?)?\(?\d{3}\)?[\s.-]\d{3}[\s.-]\d{4}\b/g,
    reason: 'Matches a phone number format.',
    warning: 'Sharing personal or colleague phone numbers publicly can create privacy risks.',
    redactedPlaceholder: '[phone number removed]',
  },
  {
    category: 'Confidential Project',
    severity: 'review',
    pattern:
      /\b(?:project\s+(?:[A-Z][a-zA-Z0-9_-]+)|codename\s+[A-Za-z0-9_-]+|unreleased\s+(?:feature|product|roadmap|build|version))\b/g,
    reason: 'Mentions a named project, codename, or unreleased product detail.',
    warning: 'Double-check whether this initiative has been approved for public announcement.',
    redactedPlaceholder: 'an upcoming initiative',
  },
  {
    category: 'Internal Company Info',
    severity: 'review',
    pattern:
      /\b(?:internal\s+(?:only|memo|deck|roadmap|meeting|notes|metrics|dashboard|server|link)|under\s+nda|do\s+not\s+share|strictly\s+confidential|confidential|proprietary|embargo(?:ed)?|staging\s+url|jira\s+ticket)\b/gi,
    reason: 'Uses wording commonly tied to internal or non-public company material.',
    warning: 'Confirm with your team that no private internal context is revealed.',
    redactedPlaceholder: 'internal team learnings',
  },
  {
    category: 'Financial / Business Info',
    severity: 'review',
    pattern:
      /\$\s?\d+(?:[.,]\d+)?\s?(?:k|m|b|million|billion|thousand)?\s?(?:arr|mrr|revenue|profit|budget|valuation|loss|deal|salary|bonus)?\b|\b\d+(?:\.\d+)?%\s?(?:profit\s*margin|gross\s*margin|churn|discount|equity)\b|\b(?:q[1-4]\s+revenue|annual\s+salary|burn\s+rate|acquisition\s+talks|layoff\s+plans|pricing\s+sheet|client\s+contract)\b/gi,
    reason: 'References financial figures, compensation, pricing, or sensitive business terms.',
    warning: 'Check whether these numbers or business updates are cleared for public sharing.',
    redactedPlaceholder: 'our latest business metrics',
  },
];

export const SCANNER_DISCLAIMER =
  'Prototype pattern scanner only — it cannot detect every possible confidential detail. Always review your post carefully before sharing.';

export function scanPostContent(content: string): ScanResult {
  const rawFindings: ScanFinding[] = [];

  for (const rule of DETECTION_RULES) {
    const regex = new RegExp(rule.pattern.source, rule.pattern.flags);
    let match: RegExpExecArray | null = regex.exec(content);

    while (match !== null) {
      const value = match[0];
      if (value && value.trim().length > 0) {
        rawFindings.push({
          id: `flag-${rule.category.slice(0, 3).toLowerCase()}-${match.index}-${rawFindings.length}`,
          start: match.index,
          end: match.index + value.length,
          match: value,
          category: rule.category,
          severity: rule.severity,
          reason: rule.reason,
          warning: rule.warning,
          redactedPlaceholder: rule.redactedPlaceholder,
        });
      }
      if (match.index === regex.lastIndex) {
        regex.lastIndex += 1;
      }
      match = regex.exec(content);
    }
  }

  // Sort by severity (high first), then start index, and deduplicate overlapping ranges
  rawFindings.sort((a, b) => {
    if (a.start !== b.start) return a.start - b.start;
    if (a.severity !== b.severity) return a.severity === 'high' ? -1 : 1;
    return b.end - b.start - (a.end - a.start);
  });

  const nonOverlapping: ScanFinding[] = [];
  for (const item of rawFindings) {
    const overlaps = nonOverlapping.some(
      (kept) => Math.max(kept.start, item.start) < Math.min(kept.end, item.end)
    );
    if (!overlaps) {
      nonOverlapping.push(item);
    }
  }

  const hasHigh = nonOverlapping.some((f) => f.severity === 'high');
  const hasReview = nonOverlapping.some((f) => f.severity === 'review');

  const status: ScanResult['status'] = hasHigh
    ? 'red'
    : hasReview
      ? 'yellow'
      : 'green';

  const scannedAt = new Date().toLocaleTimeString([], {
    hour: '2-digit',
    minute: '2-digit',
  });

  return {
    status,
    findings: nonOverlapping,
    scannedAt,
    disclaimer: SCANNER_DISCLAIMER,
  };
}

export const SAMPLE_RISKY_POST = `Big update from our Tuesday sprint on Project Apollo!

We finally crossed $2.4M ARR this quarter and our internal roadmap stays strictly confidential until next month, so do not share this outside the team yet.

Quick debug note I pasted earlier:
API key: sk-demo1234567890abcdef
Temp password: LaunchPass2026!

If anyone wants early access to the unreleased feature, ping me directly at alex.morgan@internal-acme.io or (415) 555-0194.

Proud of what the crew built this month!`;
