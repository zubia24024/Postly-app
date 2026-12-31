import React, { useEffect, useState } from 'react';
import {
  ArrowRight,
  Compass,
  EyeOff,
  Lightbulb,
  MessageSquareText,
  PenSquare,
  Plus,
  Quote,
  RefreshCw,
  ShieldAlert,
  ShieldCheck,
} from 'lucide-react';
import {
  formatDashboardDate,
  formatShortDateLabel,
  getSecurityReminder,
  getTodayThought,
  getTodayTipsPair,
  type DailyTipCategory,
} from '../data/dailyContent';
import { APP_IMAGES } from '../data/sampleData';
import type { UserProfile } from '../types';
import { SafeImage } from './SafeImage';

interface DashboardHomeProps {
  user: UserProfile;
  onCreatePost: () => void;
}

const TIP_ICONS: Record<DailyTipCategory, React.ReactNode> = {
  'LinkedIn Writing': <PenSquare className="h-4 w-4 text-[#60A5FA]" />,
  Communication: <MessageSquareText className="h-4 w-4 text-[#60A5FA]" />,
  Privacy: <EyeOff className="h-4 w-4 text-[#60A5FA]" />,
  Cybersecurity: <ShieldCheck className="h-4 w-4 text-[#60A5FA]" />,
  'Career Growth': <Compass className="h-4 w-4 text-[#60A5FA]" />,
};

export const DashboardHome: React.FC<DashboardHomeProps> = ({
  user,
  onCreatePost,
}) => {
  const displayName = user.name.trim() || 'Creator';
  const today = new Date();
  const weekdayLabel = formatDashboardDate(today);
  const fullDateLabel = formatShortDateLabel(today);
  const thought = getTodayThought(today);

  const [tipOffset, setTipOffset] = useState(0);
  const [reminderOffset, setReminderOffset] = useState(0);

  // Gently rotate security reminders every 8 seconds while staying on the dashboard
  useEffect(() => {
    const timer = window.setInterval(() => {
      setReminderOffset((prev) => prev + 1);
    }, 8000);
    return () => window.clearInterval(timer);
  }, []);

  const visibleTips = getTodayTipsPair(tipOffset, today);
  const activeReminder = getSecurityReminder(reminderOffset, today);

  return (
    <div className="mx-auto max-w-5xl space-y-6">
      {/* A. Welcome Section — primary creative workspace CTA */}
      <section
        aria-label="Welcome"
        className="card-hover animate-view-enter relative overflow-hidden rounded-2xl border border-[#2E7BFF]/30 bg-gradient-to-br from-[#0E1628] via-[#0C111C] to-[#080D18] electric-glow-subtle"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -left-24 -top-24 h-72 w-72 rounded-full bg-[#2E7BFF]/18 blur-[100px]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute bottom-0 right-1/3 h-48 w-48 rounded-full bg-[#38BDF8]/8 blur-[90px]"
        />

        <div className="relative grid lg:grid-cols-12 items-stretch">
          <div className="lg:col-span-7 flex flex-col justify-center gap-5 p-6 sm:p-8 lg:p-10">
            <div className="flex items-center gap-2.5 text-xs font-medium text-[#60A5FA]">
              <ShieldCheck className="h-4 w-4" />
              <span>{weekdayLabel}</span>
            </div>

            <div className="space-y-2.5">
              <h1 className="text-2xl sm:text-3xl font-semibold tracking-tight leading-[1.18] text-white">
                Welcome back, {displayName}
              </h1>
              <p className="max-w-lg text-sm sm:text-[15px] leading-relaxed text-[#94A3B8]">
                Your next great professional post starts here.
              </p>
            </div>

            <div className="pt-1">
              <button
                type="button"
                onClick={onCreatePost}
                className="group inline-flex min-h-[46px] items-center gap-2.5 rounded-xl bg-[#2E7BFF] px-6 py-3 text-sm font-semibold text-white electric-glow transition-all duration-200 hover:bg-[#1D68EC] cursor-pointer whitespace-nowrap"
              >
                <Plus className="h-4 w-4" />
                <span>Create New Post</span>
                <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
              </button>
            </div>
          </div>

          <div className="relative hidden lg:block lg:col-span-5 min-h-[230px]">
            <SafeImage
              src={APP_IMAGES.editorialCover}
              alt="Minimalist obsidian desk with notebook and electric blue prism light beam"
              className="absolute inset-0 h-full w-full object-cover object-center"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-r from-[#0C111C] via-[#0C111C]/45 to-transparent"
            />
          </div>
        </div>
      </section>

      {/* B & C. Thought of the Day + Daily Tips (2 concise tips at a time) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
        {/* B. Thought of the Day */}
        <section
          aria-label="Thought of the Day"
          className="card-hover animate-view-enter relative overflow-hidden lg:col-span-6 flex flex-col justify-between gap-6 rounded-2xl border border-[#1F2B42] bg-gradient-to-br from-[#0E1525] via-[#0C111C] to-[#090E18] p-6 sm:p-7"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-12 -top-12 h-40 w-40 rounded-full bg-[#2E7BFF]/10 blur-[60px]"
          />

          <div className="relative space-y-5">
            <div className="flex items-center justify-between gap-3">
              <div className="flex items-center gap-2.5">
                <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-[#2B3B5A] bg-[#111827] text-[#60A5FA]">
                  <Quote className="h-4 w-4" />
                </div>
                <h2 className="text-sm font-semibold tracking-tight text-white">
                  Thought of the Day
                </h2>
              </div>
              <span className="text-xs text-[#64748B] whitespace-nowrap">{fullDateLabel}</span>
            </div>

            <blockquote className="font-[family-name:var(--font-display)] text-lg sm:text-[1.35rem] font-medium leading-[1.42] tracking-tight text-[#F8FAFC]">
              &ldquo;{thought.quote}&rdquo;
            </blockquote>
          </div>

          <div className="relative flex items-center justify-between gap-3 border-t border-[#1F2B42] pt-4 text-xs">
            <span className="font-medium text-[#CBD5E1]">{thought.author}</span>
            <span className="text-[#60A5FA]">{thought.theme}</span>
          </div>
        </section>

        {/* C. Daily Tips — 2 clean cards at a time with subtle refresh */}
        <section
          aria-label="Daily Tips"
          className="card-hover animate-view-enter lg:col-span-6 flex flex-col justify-between rounded-2xl border border-[#1F2B42] bg-[#0C111C] p-6 sm:p-7 space-y-5"
        >
          <div className="flex items-center justify-between gap-3">
            <div className="flex items-center gap-2.5">
              <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-[#2B3B5A] bg-[#111827] text-[#60A5FA]">
                <Lightbulb className="h-4 w-4" />
              </div>
              <div>
                <h2 className="text-sm font-semibold tracking-tight text-white">
                  Daily Tips
                </h2>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setTipOffset((prev) => prev + 1)}
              aria-label="Show next tips"
              className="inline-flex min-h-[32px] items-center gap-1.5 rounded-lg border border-[#1F2B42] bg-[#06090F] px-2.5 py-1 text-[11px] font-medium text-[#94A3B8] hover:border-[#2E7BFF]/50 hover:text-white transition-colors cursor-pointer whitespace-nowrap"
            >
              <RefreshCw className="h-3 w-3" />
              Next tips
            </button>
          </div>

          <div className="grid grid-cols-1 gap-3.5 flex-1">
            {visibleTips.map((tip) => (
              <div
                key={tip.id}
                className="animate-fade-in flex items-start gap-3.5 rounded-xl border border-[#1F2B42] bg-[#06090F]/80 p-4 transition-colors duration-150 hover:border-[#2B3B5A]"
              >
                <div className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-[#1F2B42] bg-[#0C111C]">
                  {TIP_ICONS[tip.category]}
                </div>
                <div className="min-w-0 flex-1 space-y-1">
                  <div className="flex flex-wrap items-baseline justify-between gap-x-2 gap-y-0.5">
                    <h3 className="text-sm font-semibold text-white">{tip.title}</h3>
                    <span className="text-[11px] font-medium text-[#60A5FA]">
                      {tip.category}
                    </span>
                  </div>
                  <p className="text-xs leading-relaxed text-[#94A3B8]">
                    {tip.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>

      {/* D. Stay Secure — compact rotating security reminder */}
      <section
        aria-label="Stay Secure"
        className="card-hover animate-view-enter flex flex-col sm:flex-row sm:items-center justify-between gap-4 rounded-2xl border border-[#2B3B5A]/70 bg-gradient-to-r from-[#0C1526] via-[#0C111C] to-[#0C111C] px-6 py-5"
      >
        <div className="flex items-start sm:items-center gap-4 min-w-0">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#2E7BFF]/35 bg-[#2E7BFF]/12 text-[#60A5FA]">
            <ShieldAlert className="h-5 w-5" />
          </div>
          <div key={activeReminder.id} className="animate-fade-in min-w-0 space-y-0.5">
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-[11px] font-semibold uppercase tracking-[0.08em] text-[#60A5FA]">
                Stay Secure
              </span>
              <span aria-hidden="true" className="text-[#475569]">·</span>
              <h2 className="text-sm font-semibold text-white">
                {activeReminder.title}
              </h2>
            </div>
            <p className="text-xs leading-relaxed text-[#94A3B8]">
              {activeReminder.message}
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={() => setReminderOffset((prev) => prev + 1)}
          aria-label="Show next security reminder"
          className="inline-flex min-h-[34px] shrink-0 self-start sm:self-center items-center gap-1.5 rounded-lg border border-[#1F2B42] bg-[#06090F] px-3 py-1.5 text-xs font-medium text-[#CBD5E1] hover:border-[#2E7BFF]/50 hover:text-white transition-colors cursor-pointer whitespace-nowrap"
        >
          <RefreshCw className="h-3.5 w-3.5 text-[#60A5FA]" />
          Next reminder
        </button>
      </section>
    </div>
  );
};
