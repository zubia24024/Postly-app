import React, { useState } from 'react';
import {
  Bookmark,
  FilePenLine,
  MessageSquare,
  Repeat2,
  Search,
  Send,
  ThumbsUp,
  X,
} from 'lucide-react';
import { APP_IMAGES } from '../data/sampleData';
import type { InspirationCategory, InspirationItem, UserProfile } from '../types';
import { SafeImage } from './SafeImage';

interface InspirationViewProps {
  items: InspirationItem[];
  user: UserProfile;
  onToggleSave: (id: string) => void;
  onUseVisual: (item: InspirationItem, includeCaption: boolean) => void;
}

const CATEGORIES: Array<'All' | 'Saved' | InspirationCategory> = [
  'All',
  'Saved',
  'Professional Announcements',
  'Personal Achievements',
  'Work Experiences',
  'Technology and Innovation',
  'Business Updates',
  'Career Development',
];

export const InspirationView: React.FC<InspirationViewProps> = ({
  items,
  user,
  onToggleSave,
  onUseVisual,
}) => {
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState<'All' | 'Saved' | InspirationCategory>('All');
  const [previewItem, setPreviewItem] = useState<InspirationItem | null>(null);

  const filtered = items.filter((item) => {
    const matchesCat =
      category === 'All'
        ? true
        : category === 'Saved'
          ? item.saved
          : item.category === category;
    const q = search.trim().toLowerCase();
    const matchesSearch =
      !q ||
      item.title.toLowerCase().includes(q) ||
      item.category.toLowerCase().includes(q) ||
      item.description.toLowerCase().includes(q);
    return matchesCat && matchesSearch;
  });

  return (
    <div className="space-y-6">
      <div className="space-y-1">
        <h1 className="text-2xl sm:text-3xl font-semibold tracking-tight text-white">
          Images & inspiration
        </h1>
        <p className="text-sm text-[#94A3B8]">
          Browse curated visuals and sample LinkedIn post designs, preview how they look, and attach them to your post.
        </p>
      </div>

      {/* Search & categories */}
      <div className="space-y-3">
        <div className="relative w-full max-w-sm">
          <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#64748B]" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search visuals or categories…"
            className="h-10 w-full rounded-xl border border-[#1F2B42] bg-[#0C111C] pl-10 pr-3.5 text-sm text-white placeholder-[#64748B] focus:border-[#2E7BFF] focus:outline-none"
          />
        </div>

        <div
          role="tablist"
          aria-label="Filter inspiration categories"
          className="flex items-center gap-1.5 overflow-x-auto rounded-xl border border-[#1F2B42] bg-[#0C111C] p-1"
        >
          {CATEGORIES.map((tab) => {
            const active = category === tab;
            return (
              <button
                key={tab}
                role="tab"
                type="button"
                aria-selected={active}
                onClick={() => setCategory(tab)}
                className={`min-h-[34px] rounded-lg px-3 py-1.5 text-xs font-medium transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                  active ? 'bg-[#2E7BFF] text-white' : 'text-[#94A3B8] hover:text-white'
                }`}
              >
                {tab}
              </button>
            );
          })}
        </div>
      </div>

      {/* Gallery grid */}
      {filtered.length === 0 ? (
        <div className="rounded-2xl border border-[#1F2B42] bg-[#0C111C] p-10 text-center space-y-2">
          <p className="text-sm font-medium text-white">No matching visuals found</p>
          <p className="text-xs text-[#94A3B8]">
            Try selecting All or clearing your search filter.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
          {filtered.map((item) => (
            <article
              key={item.id}
              className="card-hover flex flex-col overflow-hidden rounded-2xl border border-[#1F2B42] bg-[#0C111C]"
            >
              <button
                type="button"
                onClick={() => setPreviewItem(item)}
                className="relative aspect-video w-full overflow-hidden bg-[#06090F] cursor-pointer text-left"
              >
                <SafeImage
                  src={item.imageUrl}
                  alt={item.title}
                  className="h-full w-full object-cover transition-transform duration-300 hover:scale-[1.03]"
                />
              </button>

              <div className="flex flex-1 flex-col justify-between gap-4 p-5">
                <div className="space-y-2">
                  <div className="flex items-start justify-between gap-3">
                    <div className="min-w-0 space-y-1">
                      <p className="truncate text-[11px] font-medium text-[#60A5FA]">
                        {item.category}
                      </p>
                      <h2 className="text-base font-semibold text-white">{item.title}</h2>
                    </div>
                    <button
                      type="button"
                      onClick={() => onToggleSave(item.id)}
                      aria-label={item.saved ? 'Remove from saved designs' : 'Save design'}
                      className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border transition-colors cursor-pointer ${
                        item.saved
                          ? 'border-[#2E7BFF]/50 bg-[#2E7BFF]/15 text-[#60A5FA]'
                          : 'border-[#1F2B42] text-[#64748B] hover:text-white'
                      }`}
                    >
                      <Bookmark
                        className="h-3.5 w-3.5"
                        fill={item.saved ? 'currentColor' : 'none'}
                      />
                    </button>
                  </div>
                  <p className="text-xs leading-relaxed text-[#94A3B8] line-clamp-2">
                    {item.description}
                  </p>
                  <p className="text-[11px] text-[#64748B]">{item.designStyle}</p>
                </div>

                <div className="flex items-center justify-between gap-2 pt-1">
                  <button
                    type="button"
                    onClick={() => onUseVisual(item, false)}
                    className="inline-flex min-h-[36px] items-center gap-1.5 rounded-lg bg-[#2E7BFF] px-3.5 py-1.5 text-xs font-semibold text-white hover:bg-[#1D68EC] transition-colors cursor-pointer whitespace-nowrap"
                  >
                    <FilePenLine className="h-3.5 w-3.5" />
                    Use visual
                  </button>
                  <button
                    type="button"
                    onClick={() => setPreviewItem(item)}
                    className="min-h-[36px] rounded-lg border border-[#1F2B42] px-3 py-1.5 text-xs font-medium text-[#CBD5E1] hover:border-[#2B3B5A] hover:text-white transition-colors cursor-pointer whitespace-nowrap"
                  >
                    Preview design
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      )}

      {/* Sample post design preview modal */}
      {previewItem && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={previewItem.title}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
          onClick={() => setPreviewItem(null)}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-xl max-h-[90vh] overflow-y-auto space-y-5 rounded-2xl border border-[#2B3B5A] bg-[#0C111C] p-6 shadow-2xl"
          >
            <div className="flex items-start justify-between gap-4">
              <div className="space-y-1">
                <p className="text-xs font-medium text-[#60A5FA]">{previewItem.category}</p>
                <h3 className="text-xl font-semibold text-white">{previewItem.title}</h3>
              </div>
              <button
                type="button"
                onClick={() => setPreviewItem(null)}
                aria-label="Close design preview"
                className="flex h-9 w-9 items-center justify-center rounded-lg text-[#94A3B8] hover:bg-[#172033] hover:text-white cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Realistic LinkedIn sample post card */}
            <div className="overflow-hidden rounded-xl border border-[#1F2B42] bg-[#06090F]">
              <div className="flex items-start gap-3 p-4 pb-3">
                <SafeImage
                  src={APP_IMAGES.creatorAvatar}
                  alt={user.name}
                  className="h-10 w-10 shrink-0 rounded-full object-cover border border-[#2B3B5A]"
                />
                <div className="min-w-0">
                  <p className="text-sm font-semibold text-white">{user.name}</p>
                  <p className="line-clamp-1 text-xs text-[#94A3B8]">{user.headline}</p>
                </div>
              </div>
              <p className="px-4 pb-3 whitespace-pre-wrap text-xs sm:text-sm leading-relaxed text-[#E2E8F0]">
                {previewItem.sampleCaption}
              </p>
              <SafeImage
                src={previewItem.imageUrl}
                alt={previewItem.title}
                className="aspect-video w-full object-cover border-y border-[#1F2B42]"
              />
              <div className="flex items-center justify-between px-4 py-2.5 text-xs text-[#94A3B8]">
                <span className="inline-flex items-center gap-1.5">
                  <ThumbsUp className="h-3.5 w-3.5" /> Like
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <MessageSquare className="h-3.5 w-3.5" /> Comment
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Repeat2 className="h-3.5 w-3.5" /> Repost
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Send className="h-3.5 w-3.5" /> Send
                </span>
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-end gap-2.5">
              <button
                type="button"
                onClick={() => {
                  onUseVisual(previewItem, false);
                  setPreviewItem(null);
                }}
                className="min-h-[40px] rounded-xl border border-[#2B3B5A] bg-[#111827] px-4 py-2 text-xs font-medium text-[#E2E8F0] hover:border-[#2E7BFF] hover:text-white cursor-pointer"
              >
                Use visual only
              </button>
              <button
                type="button"
                onClick={() => {
                  onUseVisual(previewItem, true);
                  setPreviewItem(null);
                }}
                className="min-h-[40px] rounded-xl bg-[#2E7BFF] px-4 py-2 text-xs font-semibold text-white electric-glow hover:bg-[#1D68EC] cursor-pointer"
              >
                Use visual & sample caption
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
