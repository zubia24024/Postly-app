/**
 * Simulated AI enhancement helper for the POSTLY frontend prototype.
 *
 * NOTE: Keeps the original user text completely untouched and produces a
 * separate polished suggestion with detected sensitive values sanitized.
 * Structured as an isolated module so a real server-side AI endpoint can be
 * plugged in during production development.
 */

import type { ScanResult } from '../types';

export interface EnhancementOutput {
  enhancedContent: string;
  changesSummary: string[];
  sanitizedCount: number;
}

const GRAMMAR_FIXES: Array<[RegExp, string]> = [
  [/\bi\b/g, 'I'],
  [/\bdont\b/gi, "don't"],
  [/\bcant\b/gi, "can't"],
  [/\bwont\b/gi, "won't"],
  [/\bim\b/gi, "I'm"],
  [/\bweve\b/gi, "we've"],
  [/\btheyre\b/gi, "they're"],
  [/\bthats\b/gi, "that's"],
  [/\brealy\b/gi, 'really'],
  [/\bteh\b/gi, 'the'],
  [/\bdefinately\b/gi, 'definitely'],
  [/\brecieve\b/gi, 'receive'],
];

export function enhancePostWithAI(
  originalContent: string,
  scanResult: ScanResult | null
): EnhancementOutput {
  const changesSummary: string[] = [];
  let sanitizedCount = 0;
  let working = originalContent;

  // 1. Safely replace flagged spans from end -> start so offsets stay valid
  if (scanResult && scanResult.findings.length > 0) {
    const sortedDesc = [...scanResult.findings].sort((a, b) => b.start - a.start);
    for (const finding of sortedDesc) {
      const replacement =
        finding.severity === 'high'
          ? ''
          : finding.redactedPlaceholder;
      working =
        working.slice(0, finding.start) + replacement + working.slice(finding.end);
      sanitizedCount += 1;
    }

    // Remove lines that became empty label stubs after stripping credentials/emails
    working = working
      .split('\n')
      .filter((line) => {
        const trimmed = line.trim();
        if (!trimmed) return true;
        if (/^(?:api\s*key|temp\s*password|password|secret|token)\s*[:=]?$/i.test(trimmed)) {
          return false;
        }
        return true;
      })
      .join('\n');

    // Smooth leftover punctuation fragments like "at  or ."
    working = working
      .replace(/\b(?:ping|email|reach|contact)\s+me\s+(?:directly\s+)?at\s*(?:or\s*)?[.!]?/gi, 'send me a direct message here on LinkedIn.')
      .replace(/\s+([,.!?;:])/g, '$1')
      .replace(/[ \t]{2,}/g, ' ')
      .replace(/\b(or|and)\s*\./gi, '.');

    changesSummary.push(
      `Removed or generalized ${sanitizedCount} flagged sensitive ${
        sanitizedCount === 1 ? 'detail' : 'details'
      } without exposing them.`
    );
  }

  // 2. Apply clean grammar & capitalization polish
  let grammarApplied = false;
  for (const [pattern, replacement] of GRAMMAR_FIXES) {
    if (pattern.test(working)) {
      working = working.replace(pattern, replacement);
      grammarApplied = true;
    }
  }
  if (grammarApplied) {
    changesSummary.push('Fixed basic capitalization and common spelling typos.');
  }

  // 3. Improve readability & paragraph spacing
  const rawParagraphs = working
    .split(/\n{2,}/)
    .map((block) => block.trim())
    .filter(Boolean)
    .map((block) => {
      // Collapse accidental extra blank spaces inside single lines
      return block
        .split('\n')
        .map((line) => line.trim())
        .filter(Boolean)
        .join('\n');
    });

  let formatted = rawParagraphs.join('\n\n');

  // Ensure each paragraph starts cleanly capitalized
  formatted = formatted.replace(/(^|\n\n)([a-z])/g, (_, prefix: string, ch: string) => {
    return `${prefix}${ch.toUpperCase()}`;
  });

  // Add subtle professional tone framing without overriding the user's meaning
  if (formatted && !/[?.!]$/.test(formatted)) {
    formatted = `${formatted}.`;
  }

  if (formatted && !/\?/.test(formatted)) {
    formatted = `${formatted}\n\nWhat has been your biggest takeaway from a similar project recently?`;
    changesSummary.push('Added an inviting closing question to encourage thoughtful comments.');
  }

  if (formatted && !/#\w+/.test(formatted)) {
    formatted = `${formatted}\n\n#LinkedIn #Leadership #CareerGrowth`;
    changesSummary.push('Added three relevant professional hashtags for discoverability.');
  }

  if (changesSummary.length === 0) {
    changesSummary.push('Tightened line spacing and readability while preserving your voice.');
  }

  return {
    enhancedContent: formatted,
    changesSummary,
    sanitizedCount,
  };
}
