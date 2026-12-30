import React from 'react';
import {
  AlertTriangle,
  ArrowRight,
  CheckCircle2,
  FilePenLine,
  Images,
  Library,
  Plus,
  ShieldAlert,
  ShieldCheck,
} from 'lucide-react';
import { APP_IMAGES } from '../data/sampleData';
import type {
  InspirationItem,
  LibraryTemplate,
  NavSection,
  PostItem,
  UserProfile,
} from '../types';
import { AnimatedCounter } from './AnimatedCounter';
import { SafeImage } from './SafeImage';
import { SecurityStatusLabel } from './SecurityStatusLabel';

interface DashboardHomeProps {
  user: UserProfile;
  posts: PostItem[];
  templates: LibraryTemplate[];
  inspiration: InspirationItem[];
  onNavigate: (section: NavSection) => void;
  onEditPost: (post: PostItem) => void;
  onUseTemplate: (template: LibraryTemplate) => void;
  onUseInspiration: (item: InspirationItem, includeCaption: boolean) => void;
}

export const DashboardHome: React.FC<DashboardHomeProps> = ({
  user,
  posts,
  templates,
  inspiration,
  onNavigate,
  onEditPost,
  onUseTemplate,
  onUseInspiration,
}) => {
  const drafts = posts.filter((p) => p.status === 'draft');
  const published = posts.filter((p) => p.status === 'published');
  const firstName = user.name.trim().split(' ')[0] || 'Creator';

  // Security overview metrics
  const redCount = posts.filter((p) => p.securityStatus === 'red').length;
  const yellowCount = posts.filter((p) => p.securityStatus === 'yellow').length;
  const greenCount = posts.filter((p) => p.securityStatus === 'green').length;
  const scannedTotal = redCount + yellowCount + greenCount;
  const barTotal = Math.max(scannedTotal, 1);

  return (
    <div className="space-y-8">
      {/* 1. Welcome section with prominent Create New Post CTA */}
      <section className="relative overflow-hidden rounded-2xl border border-[#1F2B42] bg-[#0C111C] electric-glow-subtle">
        <div className="grid lg:grid-cols-12 items-stretch">
          <div className="lg:col-span-7 flex flex-col justify-center gap-5 p-6 sm:p-8 lg:p-10">
            <div className="space-y-2.5">
              <p className="inline-flex items-center gap-1.5 text-xs font-medium text-[#60A5FA]">
                <ShieldCheck className="h-3.5 w-3.5" />
                <span>Security-first LinkedIn workspace</span>
              </p>
              <h1 className="text-2xl sm:text-3xl font-semibold tracking-tight leading-[1.18] text-white">
                Welcome back, {firstName}.
              </h1>
              <p className="max-w-xl text-sm leading-relaxed text-[#94A3B8]">
                Write sharper LinkedIn posts and scan every draft for accidental passwords,
                API keys, emails, or internal details before you share them publicly.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <button
                type="button"
                onClick={() => onNavigate('create')}
                className="inline-flex min-h-[42px] items-center gap-2 rounded-xl bg-[#2E7BFF] px-5 py-2.5 text-sm font-semibold text-white electric-glow transition-all duration-150 hover:bg-[#1D68EC] cursor-pointer whitespace-nowrap"
              >
                <Plus className="h-4 w-4" />
                Create New Post
              </button>
              <button
                type="button"
                onClick={() => onNavigate('inspiration')}
                className="inline-flex min-h-[42px] items-center gap-2 rounded-xl border border-[#2B3B5A] bg-[#111827] px-4 py-2.5 text-sm font-medium text-[#E2E8F0] transition-colors hover:border-[#2E7BFF]/60 hover:text-white cursor-pointer whitespace-nowrap"
              >
                <Images className="h-4 w-4 text-[#60A5FA]" />
                Images & Inspiration
              </button>
            </div>
          </div>

          <div className="relative hidden lg:block lg:col-span-5 min-h-[220px]">
            <SafeImage
              src={APP_IMAGES.editorialCover}
              alt="Minimalist obsidian desk with notebook and electric blue prism light beam"
              className="absolute inset-0 h-full w-full object-cover object-center"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-r from-[#0C111C] via-[#0C111C]/35 to-transparent"
            />
          </div>
        </div>
      </section>

      {/* 2. Security Overview section with animated statistics */}
      <section aria-label="Security overview" className="space-y-3.5">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <h2 className="text-lg font-semibold tracking-tight text-white">
              Security overview
            </h2>
            <p className="mt-0.5 text-xs text-[#94A3B8]">
              Summary of demo scanner results across your drafts and processed posts.
            </p>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('create')}
            className="inline-flex items-center gap-1.5 text-xs font-medium text-[#60A5FA] hover:text-[#93C5FD] transition-colors cursor-pointer whitespace-nowrap"
          >
            Scan a post
            <ArrowRight className="h-3.5 w-3.5" />
          </button>
        </div>

        <div className="rounded-2xl border border-[#1F2B42] bg-[#0C111C] overflow-hidden">
          <div className="grid grid-cols-2 lg:grid-cols-4 divide-y lg:divide-y-0 lg:divide-x divide-[#1F2B42]">
            <div className="p-5 sm:p-6">
              <p className="text-xs font-medium text-[#94A3B8]">Posts scanned</p>
              <p className="mt-2 font-mono text-2xl sm:text-3xl font-semibold text-white">
                <AnimatedCounter value={scannedTotal} />
              </p>
              <p className="mt-1 text-xs text-[#64748B]">Checked with local scanner</p>
            </div>

            <div className="p-5 sm:p-6 border-l border-[#1F2B42] lg:border-l-0">
              <div className="flex items-center gap-1.5 text-xs font-medium text-rose-400">
                <ShieldAlert className="h-3.5 w-3.5" />
                <span>Confidential flagged</span>
              </div>
              <p className="mt-2 font-mono text-2xl sm:text-3xl font-semibold text-rose-400">
                <AnimatedCounter value={redCount} />
              </p>
              <p className="mt-1 text-xs text-[#64748B]">Red · Action required</p>
            </div>

            <div className="p-5 sm:p-6">
              <div className="flex items-center gap-1.5 text-xs font-medium text-amber-400">
                <AlertTriangle className="h-3.5 w-3.5" />
                <span>Needs review</span>
              </div>
              <p className="mt-2 font-mono text-2xl sm:text-3xl font-semibold text-amber-400">
                <AnimatedCounter value={yellowCount} />
              </p>
              <p className="mt-1 text-xs text-[#64748B]">Yellow · Check context</p>
            </div>

            <div className="p-5 sm:p-6 border-l border-[#1F2B42] lg:border-l-0">
              <div className="flex items-center gap-1.5 text-xs font-medium text-emerald-400">
                <CheckCircle2 className="h-3.5 w-3.5" />
                <span>Clear by scanner</span>
              </div>
              <p className="mt-2 font-mono text-2xl sm:text-3xl font-semibold text-emerald-400">
                <AnimatedCounter value={greenCount} />
              </p>
              <p className="mt-1 text-xs text-[#64748B]">Green · No pattern hits</p>
            </div>
          </div>

          {/* Subtle status breakdown bar */}
          <div className="border-t border-[#1F2B42] px-5 sm:px-6 py-3.5 flex flex-col sm:flex-row sm:items-center gap-3 justify-between">
            <div className="flex h-2 w-full sm:max-w-sm overflow-hidden rounded-full bg-[#151D2E]">
              {greenCount > 0 && (
                <div
                  style={{ width: `${(greenCount / barTotal) * 100}%` }}
                  className="bg-emerald-500 transition-all duration-500"
                />
              )}
              {yellowCount > 0 && (
                <div
                  style={{ width: `${(yellowCount / barTotal) * 100}%` }}
                  className="bg-amber-500 transition-all duration-500"
                />
              )}
              {redCount > 0 && (
                <div
                  style={{ width: `${(redCount / barTotal) * 100}%` }}
                  className="bg-rose-500 transition-all duration-500"
                />
              )}
            </div>
            <p className="text-[11px] text-[#64748B]">
              Simulated pattern scanner · Always double-check sensitive context manually.
            </p>
          </div>
        </div>
      </section>

      {/* 3. Saved drafts + Available templates */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-8">
        <section className="xl:col-span-7 space-y-4">
          <div className="flex items-center justify-between gap-4">
            <div>
              <h2 className="text-lg font-semibold tracking-tight text-white">
                Saved drafts
              </h2>
              <p className="mt-0.5 text-xs text-[#94A3B8]">
                Review flagged wording or continue editing drafts before sharing.
              </p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('drafts')}
              className="inline-flex items-center gap-1.5 text-xs font-medium text-[#60A5FA] hover:text-[#93C5FD] transition-colors cursor-pointer whitespace-nowrap shrink-0"
            >
              View all ({drafts.length})
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
          </div>

          <div className="divide-y divide-[#1F2B42] rounded-2xl border border-[#1F2B42] bg-[#0C111C] overflow-hidden">
            {drafts.length === 0 ? (
              <div className="p-8 text-center space-y-3">
                <p className="text-sm font-medium text-white">No saved drafts yet</p>
                <p className="text-xs text-[#94A3B8]">
                  Start a new post to scan and refine it safely.
                </p>
                <button
                  type="button"
                  onClick={() => onNavigate('create')}
                  className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg bg-[#2E7BFF] px-4 py-2 text-xs font-semibold text-white hover:bg-[#1D68EC] transition-colors cursor-pointer"
                >
                  <Plus className="h-3.5 w-3.5" />
                  Create New Post
                </button>
              </div>
            ) : (
              drafts.slice(0, 4).map((draft) => (
                <div
                  key={draft.id}
                  className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 px-5 py-4 transition-colors hover:bg-[#111827]"
                >
                  <div className="min-w-0 flex-1 space-y-1">
                    <button
                      type="button"
                      onClick={() => onEditPost(draft)}
                      className="block max-w-full truncate text-left text-sm font-semibold text-white hover:text-[#60A5FA] transition-colors cursor-pointer"
                    >
                      {draft.title}
                    </button>
                    <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs text-[#64748B] tabular-nums">
                      <SecurityStatusLabel
                        status={draft.securityStatus}
                        findingsCount={draft.findingsCount}
                        compact
                      />
                      <span aria-hidden="true">·</span>
                      <span>{draft.category}</span>
                      <span aria-hidden="true">·</span>
                      <span>{draft.updatedAt}</span>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => onEditPost(draft)}
                    className="inline-flex min-h-[36px] shrink-0 items-center gap-1.5 rounded-lg border border-[#2B3B5A] bg-[#111827] px-3 py-1.5 text-xs font-medium text-[#E2E8F0] hover:border-[#2E7BFF] hover:text-white transition-colors cursor-pointer whitespace-nowrap"
                  >
                    <FilePenLine className="h-3.5 w-3.5 text-[#60A5FA]" />
                    Review & edit
                  </button>
                </div>
              ))
            )}
          </div>
        </section>

        {/* Available templates */}
        <section className="xl:col-span-5 space-y-4">
          <div className="flex items-center justify-between gap-4">
            <div>
              <h2 className="text-lg font-semibold tracking-tight text-white">
                Available templates
              </h2>
              <p className="mt-0.5 text-xs text-[#94A3B8]">
                Safe starting frameworks from My Library.
              </p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('library')}
              className="inline-flex items-center gap-1.5 text-xs font-medium text-[#60A5FA] hover:text-[#93C5FD] transition-colors cursor-pointer whitespace-nowrap shrink-0"
            >
              <Library className="h-3.5 w-3.5" />
              Library
            </button>
          </div>

          <div className="divide-y divide-[#1F2B42] rounded-2xl border border-[#1F2B42] bg-[#0C111C] overflow-hidden">
            {templates.slice(0, 3).map((tpl) => (
              <div
                key={tpl.id}
                className="flex flex-col gap-2.5 px-5 py-4 transition-colors hover:bg-[#111827]"
              >
                <div className="space-y-1">
                  <h3 className="text-sm font-semibold text-white">{tpl.title}</h3>
                  <p className="text-xs leading-relaxed text-[#94A3B8] line-clamp-2">
                    {tpl.description}
                  </p>
                </div>
                <div className="flex items-center justify-between gap-3">
                  <span className="text-xs text-[#64748B] tabular-nums">
                    {tpl.category} · Used {tpl.usesCount} times
                  </span>
                  <button
                    type="button"
                    onClick={() => onUseTemplate(tpl)}
                    className="text-xs font-semibold text-[#60A5FA] hover:text-[#93C5FD] transition-colors cursor-pointer whitespace-nowrap"
                  >
                    Use template
                  </button>
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>

      {/* 4. Sample designs showcase (Images & Inspiration preview) */}
      <section className="space-y-4">
        <div className="flex items-center justify-between gap-4">
          <div>
            <h2 className="text-lg font-semibold tracking-tight text-white">
              Sample designs & visuals
            </h2>
            <p className="mt-0.5 text-xs text-[#94A3B8]">
              Pick a ready-made visual from Images & Inspiration for your next post.
            </p>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('inspiration')}
            className="inline-flex items-center gap-1.5 text-xs font-medium text-[#60A5FA] hover:text-[#93C5FD] transition-colors cursor-pointer whitespace-nowrap shrink-0"
          >
            Browse gallery
            <ArrowRight className="h-3.5 w-3.5" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {inspiration.slice(0, 3).map((item) => (
            <article
              key={item.id}
              className="card-hover flex flex-col overflow-hidden rounded-2xl border border-[#1F2B42] bg-[#0C111C]"
            >
              <div className="relative aspect-video overflow-hidden bg-[#06090F]">
                <SafeImage
                  src={item.imageUrl}
                  alt={item.title}
                  className="h-full w-full object-cover transition-transform duration-300 hover:scale-[1.03]"
                />
              </div>
              <div className="flex flex-1 flex-col justify-between gap-3 p-4">
                <div className="space-y-1">
                  <p className="text-[11px] font-medium text-[#60A5FA]">{item.category}</p>
                  <h3 className="text-sm font-semibold text-white">{item.title}</h3>
                </div>
                <button
                  type="button"
                  onClick={() => onUseInspiration(item, false)}
                  className="self-start text-xs font-semibold text-[#CBD5E1] hover:text-[#60A5FA] transition-colors cursor-pointer"
                >
                  Use visual in post →
                </button>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* 5. Previously processed posts table */}
      <section className="space-y-4">
        <div className="flex items-center justify-between gap-4">
          <div>
            <h2 className="text-lg font-semibold tracking-tight text-white">
              Previously processed posts
            </h2>
            <p className="mt-0.5 text-xs text-[#94A3B8]">
              Recent posts saved to history with their latest security check status.
            </p>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('history')}
            className="inline-flex items-center gap-1.5 text-xs font-medium text-[#60A5FA] hover:text-[#93C5FD] transition-colors cursor-pointer whitespace-nowrap shrink-0"
          >
            Full history
            <ArrowRight className="h-3.5 w-3.5" />
          </button>
        </div>

        <div className="overflow-x-auto rounded-2xl border border-[#1F2B42] bg-[#0C111C]">
          <table className="w-full min-w-[640px] border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-[#1F2B42] text-xs font-medium text-[#64748B]">
                <th className="px-5 py-3 font-medium">Post title</th>
                <th className="px-5 py-3 font-medium">Security status</th>
                <th className="px-5 py-3 font-medium">Category</th>
                <th className="px-5 py-3 font-medium">Date</th>
                <th className="px-5 py-3 text-right font-medium">Impressions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#1F2B42]">
              {published.slice(0, 4).map((item) => (
                <tr
                  key={item.id}
                  onClick={() => onEditPost(item)}
                  className="cursor-pointer transition-colors hover:bg-[#111827]"
                >
                  <td className="px-5 py-3.5 font-medium text-white max-w-[260px] truncate">
                    {item.title}
                  </td>
                  <td className="px-5 py-3.5">
                    <SecurityStatusLabel
                      status={item.securityStatus}
                      findingsCount={item.findingsCount}
                      compact
                    />
                  </td>
                  <td className="px-5 py-3.5 text-[#94A3B8] text-xs">{item.category}</td>
                  <td className="px-5 py-3.5 text-[#94A3B8] text-xs tabular-nums whitespace-nowrap">
                    {item.publishedAt || item.updatedAt}
                  </td>
                  <td className="px-5 py-3.5 text-right font-mono text-xs text-[#E2E8F0] tabular-nums">
                    {(item.impressions ?? 0).toLocaleString()}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
};
