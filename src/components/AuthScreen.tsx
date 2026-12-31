import React, { useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Loader2,
  ShieldCheck,
  Unlink,
} from 'lucide-react';
import {
  APPROVED_LINKEDIN_SCOPES,
  simulateLinkedInOAuthConnect,
  type LinkedInProfile,
} from '../utils/linkedinService';
import { BrandMark } from './BrandMark';
import { LinkedInLogo } from './LinkedInLogo';
import { SafeImage } from './SafeImage';

interface AuthScreenProps {
  onLinkedInConnected: (profile: LinkedInProfile) => void;
  onDisconnectAccount: () => void;
  onBackToVerification: () => void;
}

type ConnectionState = 'idle' | 'connecting' | 'connected';

export const AuthScreen: React.FC<AuthScreenProps> = ({
  onLinkedInConnected,
  onDisconnectAccount,
  onBackToVerification,
}) => {
  const [connectionState, setConnectionState] = useState<ConnectionState>('idle');
  const [connectedProfile, setConnectedProfile] = useState<LinkedInProfile | null>(null);

  const handleContinueWithLinkedIn = async () => {
    setConnectionState('connecting');
    const profile = await simulateLinkedInOAuthConnect();
    setConnectedProfile(profile);
    setConnectionState('connected');
  };

  const handleDisconnect = () => {
    setConnectedProfile(null);
    setConnectionState('idle');
    onDisconnectAccount();
  };

  const handleEnterWorkspace = () => {
    if (!connectedProfile) return;
    onLinkedInConnected(connectedProfile);
  };

  return (
    <div className="animate-fade-in relative flex min-h-screen w-full flex-col justify-between overflow-hidden bg-[#06090F] px-4 py-5 sm:px-8 sm:py-6 text-[#F8FAFC]">
      {/* Subtle midnight electric blue glow */}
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

      {/* Compact centered LinkedIn-only authentication card */}
      <main className="relative z-10 mx-auto my-6 w-full max-w-[420px]">
        <div className="rounded-2xl border border-[#1F2B42] bg-[#0C111C]/95 p-6 sm:p-7 shadow-[0_24px_60px_-24px_rgba(0,0,0,0.85)] backdrop-blur-sm">
          {connectionState === 'idle' && (
            <div className="space-y-5">
              <div className="space-y-2 text-center">
                <div className="mx-auto mb-3 flex h-11 w-11 items-center justify-center rounded-xl border border-[#0A66C2]/40 bg-[#0A66C2]/15">
                  <LinkedInLogo size={22} />
                </div>
                <h1 className="font-display text-xl font-semibold tracking-tight text-white">
                  Connect your LinkedIn account
                </h1>
                <p className="text-xs leading-relaxed text-[#94A3B8]">
                  Sign in with LinkedIn to access POSTLY, scan drafts for confidential details, and review posts before sharing.
                </p>
              </div>

              <button
                type="button"
                onClick={handleContinueWithLinkedIn}
                className="flex h-11 w-full items-center justify-center gap-2.5 rounded-xl bg-[#0A66C2] px-5 text-sm font-semibold text-white shadow-[0_8px_24px_-8px_rgba(10,102,194,0.75)] transition-all duration-150 hover:bg-[#0854A1] cursor-pointer whitespace-nowrap"
              >
                <LinkedInLogo size={18} variant="white" />
                <span>Continue with LinkedIn</span>
              </button>

              {/* Transparent OAuth permissions preview */}
              <div className="space-y-2.5 rounded-xl border border-[#1F2B42] bg-[#06090F]/80 p-4">
                <div className="flex items-center gap-2 text-xs font-medium text-[#E2E8F0]">
                  <ShieldCheck className="h-3.5 w-3.5 text-[#60A5FA]" />
                  <span>Approved OAuth permissions (planned integration)</span>
                </div>
                <ul className="space-y-1.5">
                  {APPROVED_LINKEDIN_SCOPES.map((item) => (
                    <li
                      key={item.scope}
                      className="flex items-center justify-between gap-3 text-[11px] text-[#94A3B8]"
                    >
                      <span>{item.label}</span>
                      <code className="shrink-0 font-mono text-[10px] text-[#60A5FA]">
                        {item.scope}
                      </code>
                    </li>
                  ))}
                </ul>
              </div>

              <p className="text-center text-[11px] leading-relaxed text-[#64748B]">
                Simulated OAuth prototype · Real LinkedIn API integration is not configured yet. POSTLY never asks for your LinkedIn password.
              </p>
            </div>
          )}

          {connectionState === 'connecting' && (
            <div className="animate-view-enter flex flex-col items-center justify-center py-8 text-center space-y-4">
              <div className="relative flex h-14 w-14 items-center justify-center rounded-2xl border border-[#0A66C2]/40 bg-[#0A66C2]/15">
                <LinkedInLogo size={26} />
                <Loader2 className="absolute -bottom-1.5 -right-1.5 h-5 w-5 animate-spin rounded-full bg-[#0C111C] p-0.5 text-[#60A5FA]" />
              </div>

              <div className="space-y-1">
                <h2 className="font-display text-lg font-semibold text-white">
                  Connecting with LinkedIn…
                </h2>
                <p className="text-xs text-[#94A3B8]">
                  Simulating OAuth consent handshake. No passwords are requested.
                </p>
              </div>

              <div className="h-1 w-44 overflow-hidden rounded-full bg-[#151D2E]">
                <div className="animate-scan-sweep h-full w-1/3 rounded-full bg-[#0A66C2]" />
              </div>
            </div>
          )}

          {connectionState === 'connected' && connectedProfile && (
            <div className="animate-view-enter space-y-5">
              <div className="space-y-2 text-center">
                <div className="mx-auto flex h-11 w-11 items-center justify-center rounded-xl border border-emerald-500/35 bg-emerald-500/12 text-emerald-400">
                  <CheckCircle2 className="h-5 w-5" />
                </div>
                <h2 className="font-display text-xl font-semibold text-white">
                  LinkedIn account connected
                </h2>
                <p className="text-xs text-[#94A3B8]">
                  Simulated OAuth connection successful. Review the sample profile below to continue.
                </p>
              </div>

              {/* Sample connected LinkedIn profile card */}
              <div className="flex items-center gap-3.5 rounded-xl border border-[#1F2B42] bg-[#06090F] p-4">
                <SafeImage
                  src={connectedProfile.avatarUrl}
                  alt={connectedProfile.name}
                  fallbackLabel={connectedProfile.name.slice(0, 2).toUpperCase()}
                  className="h-12 w-12 shrink-0 rounded-full object-cover border border-[#2B3B5A]"
                />
                <div className="min-w-0 flex-1 space-y-0.5">
                  <div className="flex items-center gap-2">
                    <p className="truncate text-sm font-semibold text-white">
                      {connectedProfile.name}
                    </p>
                    <LinkedInLogo size={14} />
                  </div>
                  <p className="line-clamp-1 text-xs text-[#94A3B8]">
                    {connectedProfile.headline}
                  </p>
                  <p className="font-mono text-[11px] text-[#64748B]">
                    {connectedProfile.profileHandle}
                  </p>
                </div>
              </div>

              <div className="space-y-2.5">
                <button
                  type="button"
                  onClick={handleEnterWorkspace}
                  className="flex h-11 w-full items-center justify-center gap-2 rounded-xl bg-[#2E7BFF] px-5 text-sm font-semibold text-white electric-glow transition-all hover:bg-[#1D68EC] cursor-pointer whitespace-nowrap"
                >
                  <span>Enter POSTLY Dashboard</span>
                  <ArrowRight className="h-4 w-4" />
                </button>

                <button
                  type="button"
                  onClick={handleDisconnect}
                  className="flex h-10 w-full items-center justify-center gap-2 rounded-xl border border-[#1F2B42] bg-transparent px-4 text-xs font-medium text-[#94A3B8] transition-colors hover:border-rose-500/40 hover:bg-rose-500/10 hover:text-rose-200 cursor-pointer whitespace-nowrap"
                >
                  <Unlink className="h-3.5 w-3.5" />
                  <span>Disconnect account</span>
                </button>
              </div>

              <p className="text-center text-[11px] leading-relaxed text-[#64748B]">
                Demo connection only · Not linked to a live LinkedIn account.
              </p>
            </div>
          )}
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
