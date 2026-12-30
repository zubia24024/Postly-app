import React, { useState } from 'react';
import { AlertCircle, ArrowLeft, Eye, EyeOff, Info } from 'lucide-react';
import { DEFAULT_USER } from '../data/sampleData';
import type { StoredAccount } from '../utils/storage';
import { BrandMark } from './BrandMark';

interface AuthScreenProps {
  verifiedEmail: string;
  accounts: StoredAccount[];
  initialMode?: AuthMode;
  onSignInSuccess: (account: StoredAccount) => void;
  onSignUpSuccess: (account: StoredAccount) => void;
  onBackToVerification: () => void;
  onDemoSocialClick?: (provider: 'Google' | 'LinkedIn') => void;
}

type AuthMode = 'signup' | 'login';

function isValidEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
}

const GoogleLogo: React.FC = () => (
  <svg
    width="16"
    height="16"
    viewBox="0 0 24 24"
    aria-hidden="true"
    className="shrink-0"
  >
    <path
      fill="#4285F4"
      d="M23.49 12.27c0-.85-.08-1.68-.22-2.48H12v4.69h6.44a5.51 5.51 0 0 1-2.39 3.62v3.01h3.87c2.26-2.08 3.57-5.15 3.57-8.84Z"
    />
    <path
      fill="#34A853"
      d="M12 24c3.24 0 5.96-1.07 7.95-2.89l-3.87-3.01c-1.07.72-2.45 1.15-4.08 1.15-3.14 0-5.8-2.12-6.75-4.97H1.25v3.11A12 12 0 0 0 12 24Z"
    />
    <path
      fill="#FBBC05"
      d="M5.25 14.28A7.2 7.2 0 0 1 4.87 12c0-.79.14-1.56.38-2.28V6.61H1.25A12 12 0 0 0 0 12c0 1.94.46 3.77 1.25 5.39l4-3.11Z"
    />
    <path
      fill="#EA4335"
      d="M12 4.75c1.76 0 3.34.61 4.58 1.8l3.44-3.44C17.95 1.19 15.23 0 12 0A12 12 0 0 0 1.25 6.61l4 3.11c.95-2.85 3.61-4.97 6.75-4.97Z"
    />
  </svg>
);

const LinkedInLogo: React.FC = () => (
  <svg
    width="16"
    height="16"
    viewBox="0 0 24 24"
    aria-hidden="true"
    className="shrink-0"
  >
    <rect width="24" height="24" rx="4" fill="#0A66C2" />
    <path
      fill="#FFFFFF"
      d="M7.5 9.5H5v9h2.5v-9ZM6.25 5.5A1.45 1.45 0 1 0 6.25 8.4a1.45 1.45 0 0 0 0-2.9ZM19 13.34c0-2.74-1.46-4.02-3.41-4.02-1.57 0-2.27.86-2.66 1.47V9.5h-2.5c.03.75 0 9 0 9h2.5v-5.03c0-.27.02-.54.1-.73.22-.54.71-1.1 1.54-1.1 1.09 0 1.53.83 1.53 2.04v4.82H19v-5.16Z"
    />
  </svg>
);

export const AuthScreen: React.FC<AuthScreenProps> = ({
  verifiedEmail,
  accounts,
  initialMode = 'signup',
  onSignInSuccess,
  onSignUpSuccess,
  onBackToVerification,
  onDemoSocialClick,
}) => {
  const [mode, setMode] = useState<AuthMode>(initialMode);
  const [name, setName] = useState('');
  const [email, setEmail] = useState(verifiedEmail || '');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [socialNotice, setSocialNotice] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const switchMode = (nextMode: AuthMode) => {
    setMode(nextMode);
    setError('');
    setSocialNotice('');
    setPassword('');
    setShowPassword(false);
  };

  const handleUseDemoLogin = () => {
    setMode('login');
    setEmail(DEFAULT_USER.email);
    setPassword('Password123');
    setError('');
    setSocialNotice('');
  };

  const handleSocialDemo = (provider: 'Google' | 'LinkedIn') => {
    setError('');
    const note = `${provider} sign-in is a demonstration button only — real ${provider} authentication is not connected in this prototype.`;
    setSocialNotice(note);
    onDemoSocialClick?.(provider);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setSocialNotice('');

    const trimmedEmail = email.trim().toLowerCase();

    if (mode === 'signup') {
      if (name.trim().length < 2) {
        setError('Please enter your full name (at least 2 characters).');
        return;
      }
      if (!trimmedEmail || !isValidEmail(trimmedEmail)) {
        setError('Please enter a valid email address.');
        return;
      }
      if (password.length < 6) {
        setError('Password must be at least 6 characters.');
        return;
      }
      const existing = accounts.find((acc) => acc.email.toLowerCase() === trimmedEmail);
      if (existing) {
        setError('An account with this email already exists. Try logging in instead.');
        return;
      }

      setSubmitting(true);
      window.setTimeout(() => {
        setSubmitting(false);
        onSignUpSuccess({
          name: name.trim(),
          email: trimmedEmail,
          password,
        });
      }, 300);
      return;
    }

    if (!trimmedEmail || !isValidEmail(trimmedEmail)) {
      setError('Please enter a valid email address.');
      return;
    }
    if (password.length < 6) {
      setError('Password must be at least 6 characters.');
      return;
    }

    setSubmitting(true);
    window.setTimeout(() => {
      const matched = accounts.find((acc) => acc.email.toLowerCase() === trimmedEmail);
      if (matched && matched.password !== password) {
        setSubmitting(false);
        setError('Incorrect password for this demo account.');
        return;
      }

      setSubmitting(false);
      onSignInSuccess(
        matched ?? {
          name: trimmedEmail
            .split('@')[0]
            .replace(/[._-]+/g, ' ')
            .replace(/\b\w/g, (ch) => ch.toUpperCase()),
          email: trimmedEmail,
          password,
        }
      );
    }, 300);
  };

  return (
    <div className="animate-fade-in relative flex min-h-screen w-full flex-col justify-between overflow-hidden bg-[#06090F] px-4 py-5 sm:px-8 sm:py-6 text-[#F8FAFC]">
      {/* Subtle midnight ambient background */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-0 h-[360px] w-[560px] -translate-x-1/2 rounded-full bg-[#2E7BFF]/10 blur-[120px]"
      />

      {/* Minimal top header */}
      <header className="relative z-10 mx-auto flex w-full max-w-5xl items-center justify-between gap-4">
        <button
          type="button"
          onClick={onBackToVerification}
          className="cursor-pointer focus:outline-none"
        >
          <BrandMark />
        </button>
        <button
          type="button"
          onClick={onBackToVerification}
          className="inline-flex h-8 items-center gap-1.5 text-xs font-medium text-[#94A3B8] transition-colors hover:text-white cursor-pointer whitespace-nowrap"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          Welcome
        </button>
      </header>

      {/* Compact centered authentication card */}
      <main className="relative z-10 mx-auto my-6 w-full max-w-[400px]">
        <div className="rounded-2xl border border-[#1F2B42] bg-[#0C111C]/95 p-6 sm:p-7 shadow-[0_24px_60px_-24px_rgba(0,0,0,0.85)] backdrop-blur-sm">
          {/* Heading */}
          <div className="mb-5 text-center">
            <h1 className="font-display text-lg sm:text-[19px] font-semibold tracking-[0.03em] text-white">
              {mode === 'signup' ? 'SIGN UP TO GET STARTED' : 'LOGIN TO POSTLY'}
            </h1>
            <p className="mt-1.5 text-xs text-[#94A3B8]">
              {mode === 'signup'
                ? 'Create your workspace account in seconds.'
                : 'Enter your email and password to continue.'}
            </p>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} noValidate className="space-y-3.5">
            {mode === 'signup' && (
              <div className="space-y-1">
                <label
                  htmlFor="auth-name"
                  className="block text-xs font-medium text-[#CBD5E1]"
                >
                  Full Name
                </label>
                <input
                  id="auth-name"
                  type="text"
                  autoComplete="name"
                  value={name}
                  onChange={(e) => {
                    setName(e.target.value);
                    if (error) setError('');
                  }}
                  placeholder="Alex Rivera"
                  className="h-10 w-full rounded-lg border border-[#1F2B42] bg-[#06090F] px-3.5 text-[13px] text-white placeholder-[#64748B] transition-colors focus:border-[#2E7BFF] focus:outline-none focus:ring-2 focus:ring-[#2E7BFF]/20"
                />
              </div>
            )}

            <div className="space-y-1">
              <label
                htmlFor="auth-email"
                className="block text-xs font-medium text-[#CBD5E1]"
              >
                Email Address
              </label>
              <input
                id="auth-email"
                type="email"
                autoComplete="email"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  if (error) setError('');
                }}
                placeholder="you@company.com"
                className="h-10 w-full rounded-lg border border-[#1F2B42] bg-[#06090F] px-3.5 text-[13px] text-white placeholder-[#64748B] transition-colors focus:border-[#2E7BFF] focus:outline-none focus:ring-2 focus:ring-[#2E7BFF]/20"
              />
            </div>

            <div className="space-y-1">
              <div className="flex items-center justify-between">
                <label
                  htmlFor="auth-password"
                  className="block text-xs font-medium text-[#CBD5E1]"
                >
                  Password
                </label>
                {mode === 'login' && (
                  <button
                    type="button"
                    onClick={handleUseDemoLogin}
                    className="text-[11px] font-medium text-[#60A5FA] hover:text-[#93C5FD] transition-colors cursor-pointer"
                  >
                    Fill demo login
                  </button>
                )}
              </div>
              <div className="relative">
                <input
                  id="auth-password"
                  type={showPassword ? 'text' : 'password'}
                  autoComplete={mode === 'login' ? 'current-password' : 'new-password'}
                  value={password}
                  onChange={(e) => {
                    setPassword(e.target.value);
                    if (error) setError('');
                  }}
                  placeholder="At least 6 characters"
                  className="h-10 w-full rounded-lg border border-[#1F2B42] bg-[#06090F] pl-3.5 pr-10 text-[13px] text-white placeholder-[#64748B] transition-colors focus:border-[#2E7BFF] focus:outline-none focus:ring-2 focus:ring-[#2E7BFF]/20"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((prev) => !prev)}
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                  className="absolute right-1.5 top-1/2 flex h-7 w-7 -translate-y-1/2 items-center justify-center rounded-md text-[#64748B] transition-colors hover:bg-[#172033] hover:text-white cursor-pointer"
                >
                  {showPassword ? (
                    <EyeOff className="h-3.5 w-3.5" />
                  ) : (
                    <Eye className="h-3.5 w-3.5" />
                  )}
                </button>
              </div>
            </div>

            {error && (
              <div
                role="alert"
                className="flex items-start gap-2 rounded-lg border border-rose-500/35 bg-rose-500/10 px-3 py-2 text-xs text-rose-200 leading-snug"
              >
                <AlertCircle className="mt-0.5 h-3.5 w-3.5 shrink-0 text-rose-400" />
                <span>{error}</span>
              </div>
            )}

            <button
              type="submit"
              disabled={submitting}
              className="mt-1 flex h-10 w-full items-center justify-center rounded-lg bg-[#2E7BFF] px-4 text-[13px] font-semibold text-white shadow-[0_0_22px_-6px_rgba(46,123,255,0.65)] transition-all duration-150 hover:bg-[#1D68EC] disabled:opacity-60 cursor-pointer whitespace-nowrap"
            >
              {submitting
                ? mode === 'signup'
                  ? 'Creating account…'
                  : 'Logging in…'
                : mode === 'signup'
                  ? 'Sign Up'
                  : 'Login'}
            </button>
          </form>

          {/* Switch between Sign-up & Login */}
          <p className="mt-4 text-center text-xs text-[#94A3B8]">
            {mode === 'signup' ? (
              <>
                Already have an account?{' '}
                <button
                  type="button"
                  onClick={() => switchMode('login')}
                  className="font-semibold text-[#60A5FA] transition-colors hover:text-[#93C5FD] cursor-pointer"
                >
                  LOGIN
                </button>
              </>
            ) : (
              <>
                Don&apos;t have an account?{' '}
                <button
                  type="button"
                  onClick={() => switchMode('signup')}
                  className="font-semibold text-[#60A5FA] transition-colors hover:text-[#93C5FD] cursor-pointer"
                >
                  SIGN UP
                </button>
              </>
            )}
          </p>

          {/* OR separator */}
          <div className="my-5 flex items-center gap-3">
            <span className="h-px flex-1 bg-[#1F2B42]" aria-hidden="true" />
            <span className="text-[11px] font-medium tracking-wider text-[#64748B]">OR</span>
            <span className="h-px flex-1 bg-[#1F2B42]" aria-hidden="true" />
          </div>

          {/* Social demo buttons */}
          <div className="space-y-2.5">
            <button
              type="button"
              onClick={() => handleSocialDemo('Google')}
              className="flex h-10 w-full items-center justify-center gap-2.5 rounded-lg border border-[#1F2B42] bg-[#06090F] px-4 text-[13px] font-medium text-[#E2E8F0] transition-colors hover:border-[#2B3B5A] hover:bg-[#111827] hover:text-white cursor-pointer whitespace-nowrap"
            >
              <GoogleLogo />
              <span>Continue with Google</span>
            </button>

            <button
              type="button"
              onClick={() => handleSocialDemo('LinkedIn')}
              className="flex h-10 w-full items-center justify-center gap-2.5 rounded-lg border border-[#1F2B42] bg-[#06090F] px-4 text-[13px] font-medium text-[#E2E8F0] transition-colors hover:border-[#2B3B5A] hover:bg-[#111827] hover:text-white cursor-pointer whitespace-nowrap"
            >
              <LinkedInLogo />
              <span>Continue with LinkedIn</span>
            </button>
          </div>

          {socialNotice && (
            <div
              role="status"
              className="mt-3.5 flex items-start gap-2 rounded-lg border border-[#2E7BFF]/30 bg-[#2E7BFF]/10 px-3 py-2 text-[11px] leading-snug text-[#BFDBFE]"
            >
              <Info className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#60A5FA]" />
              <span>{socialNotice}</span>
            </div>
          )}

          {/* Honest prototype note */}
          <p className="mt-5 text-center text-[11px] leading-relaxed text-[#64748B]">
            Demo prototype · Social buttons and accounts are simulated locally.
          </p>
        </div>
      </main>

      {/* Quiet bottom footer */}
      <footer className="relative z-10 mx-auto flex w-full max-w-5xl flex-wrap items-center justify-between gap-2 text-[11px] text-[#64748B]">
        <span>Postly – LinkedIn Post Creator</span>
        <span>Create. Connect. Share.</span>
      </footer>
    </div>
  );
};
