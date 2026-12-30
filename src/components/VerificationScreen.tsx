import React, { useCallback, useEffect, useRef, useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { BrandMark } from './BrandMark';

interface VerificationScreenProps {
  initialEmail?: string;
  onVerified: (email: string) => void;
}

const AUTO_REDIRECT_MS = 6000;
const FADE_DURATION_MS = 420;

export const VerificationScreen: React.FC<VerificationScreenProps> = ({
  initialEmail = '',
  onVerified,
}) => {
  const [isLeaving, setIsLeaving] = useState(false);
  const completedRef = useRef(false);
  const leaveTimerRef = useRef<number | null>(null);

  const proceedToAuth = useCallback(() => {
    if (completedRef.current) return;
    completedRef.current = true;
    setIsLeaving(true);
    leaveTimerRef.current = window.setTimeout(() => {
      onVerified(initialEmail);
    }, FADE_DURATION_MS);
  }, [initialEmail, onVerified]);

  useEffect(() => {
    const autoTimer = window.setTimeout(() => {
      proceedToAuth();
    }, AUTO_REDIRECT_MS);

    return () => {
      window.clearTimeout(autoTimer);
      if (leaveTimerRef.current !== null) {
        window.clearTimeout(leaveTimerRef.current);
      }
    };
  }, [proceedToAuth]);

  return (
    <div
      className={`relative flex min-h-screen w-full flex-col items-center justify-center overflow-hidden bg-[#06090F] px-6 text-[#F8FAFC] transition-opacity duration-400 ease-out ${
        isLeaving ? 'opacity-0' : 'opacity-100'
      }`}
    >
      {/* Subtle midnight radial ambient glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/2 h-[420px] w-[420px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#2E7BFF]/12 blur-[110px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(46,123,255,0.06),transparent_65%)]"
      />

      {/* Minimal centered welcome stack */}
      <main className="animate-fade-in relative z-10 flex w-full max-w-md flex-col items-center text-center">
        <div className="mb-7 scale-110">
          <BrandMark />
        </div>

        <h1 className="font-display text-2xl sm:text-[28px] font-semibold tracking-[0.06em] text-white">
          WELCOME TO POSTLY
        </h1>

        <p className="mt-2.5 text-sm font-normal tracking-[0.03em] text-[#94A3B8]">
          Create. Connect. Share.
        </p>

        {/* Subtle auto-advance progress bar */}
        <div className="mt-9 h-[2px] w-40 overflow-hidden rounded-full bg-[#1F2B42]">
          <div className="animate-welcome-progress h-full w-full rounded-full bg-[#2E7BFF] shadow-[0_0_12px_rgba(46,123,255,0.85)]" />
        </div>

        <div className="mt-6 flex items-center gap-3">
          <button
            type="button"
            onClick={proceedToAuth}
            className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-[#1F2B42] bg-[#0C111C]/90 px-4 text-xs font-medium text-[#CBD5E1] transition-all duration-150 hover:border-[#2E7BFF]/60 hover:text-white cursor-pointer whitespace-nowrap"
          >
            Continue
            <ArrowRight className="h-3.5 w-3.5 text-[#60A5FA]" />
          </button>
        </div>
      </main>

      {/* Quiet bottom label */}
      <footer className="absolute bottom-6 left-0 right-0 z-10 text-center text-[11px] text-[#64748B]">
        Postly · LinkedIn Post Creator
      </footer>
    </div>
  );
};
