/**
 * Demo-only client-side session persistence for the POSTLY frontend prototype.
 *
 * NOTE: This module uses browser localStorage strictly to simulate persistent
 * LinkedIn OAuth connection state for demonstration purposes. It is kept
 * separate from real production authentication and never stores passwords.
 */

export const DEMO_SESSION_KEY = 'postly_demo_session_v1';

export interface DemoSession {
  kind: 'demo-local-session';
  provider?: 'linkedin-oauth-demo';
  name: string;
  email: string;
  headline?: string;
  signedInAt: string;
}

export function isValidDemoSession(value: unknown): value is DemoSession {
  if (!value || typeof value !== 'object') return false;
  const candidate = value as Record<string, unknown>;

  if (candidate.kind !== 'demo-local-session') return false;
  if (typeof candidate.name !== 'string' || candidate.name.trim().length === 0) return false;
  if (
    typeof candidate.email !== 'string' ||
    !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(candidate.email.trim())
  ) {
    return false;
  }
  if (typeof candidate.signedInAt !== 'string' || Number.isNaN(Date.parse(candidate.signedInAt))) {
    return false;
  }

  return true;
}

export function loadDemoSession(): DemoSession | null {
  if (typeof window === 'undefined') return null;
  try {
    const raw = window.localStorage.getItem(DEMO_SESSION_KEY);
    if (!raw) return null;
    const parsed: unknown = JSON.parse(raw);
    if (!isValidDemoSession(parsed)) {
      window.localStorage.removeItem(DEMO_SESSION_KEY);
      return null;
    }
    return parsed;
  } catch {
    try {
      window.localStorage.removeItem(DEMO_SESSION_KEY);
    } catch {
      // Ignore storage access errors in restricted browsing contexts
    }
    return null;
  }
}

export function saveDemoSession(account: {
  name: string;
  email: string;
  headline?: string;
  provider?: 'linkedin-oauth-demo';
}): DemoSession | null {
  const session: DemoSession = {
    kind: 'demo-local-session',
    provider: account.provider ?? 'linkedin-oauth-demo',
    name: account.name.trim(),
    email: account.email.trim().toLowerCase(),
    headline: account.headline,
    signedInAt: new Date().toISOString(),
  };

  if (typeof window === 'undefined') return session;

  try {
    window.localStorage.setItem(DEMO_SESSION_KEY, JSON.stringify(session));
    return session;
  } catch {
    return null;
  }
}

export function clearDemoSession(): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.removeItem(DEMO_SESSION_KEY);
  } catch {
    // Ignore storage access errors in restricted browsing contexts
  }
}
