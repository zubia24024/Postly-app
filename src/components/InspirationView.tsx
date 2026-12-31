import React, { useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft,
  Bookmark,
  Check,
  Eye,
  MessageSquare,
  Palette,
  Repeat2,
  RotateCcw,
  Search,
  Send,
  Sparkles,
  ThumbsUp,
  X,
} from 'lucide-react';
import { formatShortDateLabel, getLocalDaySeed } from '../data/dailyContent';
import {
  DESIGN_THEME_FILTERS,
  getSchemePalettePreview,
  type DesignThemeFilterId,
} from '../data/designThemes';
import { APP_IMAGES } from '../data/sampleData';
import type { InspirationCategory, InspirationItem, UserProfile } from '../types';
import { SafeImage } from './SafeImage';

interface InspirationViewProps {
  items: InspirationItem[];
  user: UserProfile;
  onToggleSave: (id: string) => void;
  onUseVisual: (item: InspirationItem, includeCaption: boolean) => void;
  onBackToCreate?: () => void;
}

const CATEGORIES: Array<'All' | 'Saved' | InspirationCategory> = [
  'All',
  'Saved',
  'Corporate',
  'Pastel',
  'Minimal',
  'Dark',
  'Creative',
  'Professional Announcements',
  'Personal Achievements',
  'Work Experiences',
  'Technology & Innovation',
  'Business Updates',
  'Career Development',
];

function itemMatchesTheme(item: InspirationItem, filterId: DesignThemeFilterId): boolean {
  if (filterId === 'all') return true;
  const filter = DESIGN_THEME_FILTERS.find((entry) => entry.id === filterId);
  if (!filter?.tag) return true;
  return Boolean(item.themes?.includes(filter.tag));
}

function itemMatchesCategory(
  item: InspirationItem,
  selected: 'All' | 'Saved' | InspirationCategory
): boolean {
  if (selected === 'All') return true;
  if (selected === 'Saved') return item.saved;
  if (item.category === selected) return true;
  return Boolean(item.collections?.includes(selected));
}

export const InspirationView: React.FC<InspirationViewProps> = ({
  items,
  user,
  onToggleSave,
  onUseVisual,
  onBackToCreate,
}) => {
  const [search, setSearch] = useState('');
  const [themeFilter, setThemeFilter] = useState<DesignThemeFilterId>('all');
  const [category, setCategory] = useState<'All' | 'Saved' | InspirationCategory>('All');
  const [previewItem, setPreviewItem] = useState<InspirationItem | null>(null);

  // Close preview modal with Escape key
  useEffect(() => {
    if (!previewItem) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setPreviewItem(null);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [previewItem]);

  // Keep previewItem synced when bookmark status changes inside modal
  const activePreview = useMemo(() => {
    if (!previewItem) return null;
    return items.find((item) => item.id === previewItem.id) ?? previewItem;
  }, [items, previewItem]);

  const today = new Date();
  const dateLabel = formatShortDateLabel(today);

  // Rotate Design of the Day deterministically each day
  const designOfTheDay = useMemo(() => {
    if (items.length === 0) return null;
    const seed = getLocalDaySeed(today);
    return items[seed % items.length];
  }, [items, today.getFullYear(), today.getMonth(), today.getDate()]);

  const savedCount = useMemo(
    () => items.filter((item) => item.saved).length,
    [items]
  );

  const activeThemeMeta = useMemo(
    () =>
      DESIGN_THEME_FILTERS.find((entry) => entry.id === themeFilter) ??
      DESIGN_THEME_FILTERS[0],
    [themeFilter]
  );

  const themeCounts = useMemo(() => {
    const counts: Record<DesignThemeFilterId, number> = {
      all: items.length,
      light: 0,
      dark: 0,
      minimal: 0,
      pastel: 0,
      gradient: 0,
      corporate: 0,
    };
    for (const item of items) {
      for (const theme of item.themes ?? []) {
        const key = theme.toLowerCase() as DesignThemeFilterId;
        if (key in counts) counts[key] += 1;
      }
    }
    return counts;
  }, [items]);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return items.filter((item) => {
      const matchesTheme = itemMatchesTheme(item, themeFilter);
      const matchesCat = itemMatchesCategory(item, category);
      const matchesSearch =
        !q ||
        item.title.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q) ||
        item.description.toLowerCase().includes(q) ||
        item.designStyle.toLowerCase().includes(q) ||
        (item.themeLabel?.toLowerCase().includes(q) ?? false) ||
        (item.layoutType?.toLowerCase().includes(q) ?? false) ||
        (item.collections?.some((c) => c.toLowerCase().includes(q)) ?? false) ||
        (item.themes?.some((theme) => theme.toLowerCase().includes(q)) ?? false);
      return matchesTheme && matchesCat && matchesSearch;
    });
  }, [items, themeFilter, category, search]);

  const hasActiveFilters = themeFilter !== 'all' || category !== 'All' || search.trim() !== '';

  const resetFilters = () => {
    setThemeFilter('all');
    setCategory('All');
    setSearch('');
  };

  return (
    <div className="space-y-7">
      {/* Header */}
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div className="space-y-2">
          {onBackToCreate && (
            <button
              type="button"
              onClick={onBackToCreate}
              className="inline-flex min-h-[34px] items-center gap-1.5 rounded-lg border border-[#2B3B5A] bg-[#0C111C] px-3 py-1.5 text-xs font-medium text-[#CBD5E1] transition-colors hover:border-[#2E7BFF] hover:text-white cursor-pointer"
            >
              <ArrowLeft className="h-3.5 w-3.5 text-[#60A5FA]" />
              Back to Create Post
            </button>
          )}
          <div className="space-y-1">
            <h1 className="text-2xl sm:text-3xl font-semibold tracking-tight text-white">
              Images &amp; Inspiration
            </h1>
            <p className="text-sm text-[#94A3B8]">
              Browse light, dark, pastel, minimal, gradient, and corporate LinkedIn post designs crafted for real professional stories.
            </p>
          </div>
        </div>

        <p className="text-xs text-[#64748B] tabular-nums whitespace-nowrap">
          {filtered.length} of {items.length} designs · {savedCount} saved
        </p>
      </div>

      {/* Design of the Day spotlight */}
      {designOfTheDay && (
        <section
          aria-label="Design of the Day"
          className="card-hover animate-view-enter overflow-hidden rounded-2xl border border-[#2E7BFF]/35 bg-gradient-to-br from-[#0F172A] via-[#0C111C] to-[#080D18] electric-glow-subtle"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
            <button
              type="button"
              onClick={() => setPreviewItem(designOfTheDay)}
              className={`group relative lg:col-span-6 aspect-video lg:aspect-auto lg:min-h-[250px] overflow-hidden cursor-pointer border-b lg:border-b-0 lg:border-r border-[#1F2B42] ${
                designOfTheDay.themes?.includes('Light') ? 'bg-[#E0F2FE]' : 'bg-[#06090F]'
              }`}
            >
              <SafeImage
                src={designOfTheDay.imageUrl}
                alt={designOfTheDay.title}
                className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
              />
            </button>

            <div className="lg:col-span-6 flex flex-col justify-between gap-5 p-6 sm:p-7">
              <div className="space-y-3">
                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-2 text-xs font-semibold text-[#60A5FA]">
                    <Sparkles className="h-4 w-4" />
                    <span>Design of the Day</span>
                  </div>
                  <span className="text-xs text-[#64748B] whitespace-nowrap">{dateLabel}</span>
                </div>

                <div className="space-y-1.5">
                  <h2 className="text-xl sm:text-2xl font-semibold tracking-tight text-white">
                    {designOfTheDay.title}
                  </h2>
                  <p className="text-xs leading-relaxed text-[#94A3B8]">
                    {designOfTheDay.description}
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1.5 text-xs text-[#94A3B8]">
                  <span className="inline-flex items-center gap-1">
                    {(
                      designOfTheDay.palettePreview ??
                      getSchemePalettePreview(designOfTheDay.colorSchemeId)
                    )
                      .slice(0, 4)
                      .map((hex, index) => (
                        <span
                          key={`dotd-sw-${index}`}
                          className="h-2.5 w-2.5 rounded-sm border border-white/20"
                          style={{ backgroundColor: hex }}
                        />
                      ))}
                  </span>
                  <span className="text-[#E2E8F0]">
                    {designOfTheDay.themeLabel || designOfTheDay.designStyle}
                  </span>
                  <span aria-hidden="true" className="text-[#475569]">·</span>
                  <span>{designOfTheDay.category}</span>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-2.5">
                <button
                  type="button"
                  onClick={() => onUseVisual(designOfTheDay, false)}
                  className="inline-flex min-h-[40px] items-center gap-1.5 rounded-xl bg-[#2E7BFF] px-4 py-2 text-xs font-semibold text-white electric-glow hover:bg-[#1D68EC] transition-colors cursor-pointer whitespace-nowrap"
                >
                  <Check className="h-3.5 w-3.5" />
                  Select Design
                </button>
                <button
                  type="button"
                  onClick={() => setPreviewItem(designOfTheDay)}
                  className="inline-flex min-h-[40px] items-center gap-1.5 rounded-xl border border-[#2B3B5A] bg-[#111827] px-4 py-2 text-xs font-medium text-[#E2E8F0] hover:border-[#2E7BFF] hover:text-white transition-colors cursor-pointer whitespace-nowrap"
                >
                  <Eye className="h-3.5 w-3.5 text-[#60A5FA]" />
                  Preview
                </button>
                <button
                  type="button"
                  onClick={() => onToggleSave(designOfTheDay.id)}
                  aria-label={
                    designOfTheDay.saved ? 'Remove from saved designs' : 'Save Design of the Day'
                  }
                  className={`flex h-10 w-10 items-center justify-center rounded-xl border transition-colors cursor-pointer ${
                    designOfTheDay.saved
                      ? 'border-[#2E7BFF]/50 bg-[#2E7BFF]/15 text-[#60A5FA]'
                      : 'border-[#1F2B42] bg-[#06090F] text-[#94A3B8] hover:text-white'
                  }`}
                >
                  <Bookmark
                    className="h-4 w-4"
                    fill={designOfTheDay.saved ? 'currentColor' : 'none'}
                  />
                </button>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Filters stack */}
      <div className="space-y-3">
        {/* Search + Design Theme filter */}
        <div className="flex flex-col lg:flex-row lg:items-center gap-3">
          <div className="relative w-full lg:max-w-xs shrink-0">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#64748B]" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search colours, categories, or layouts…"
              className="h-10 w-full rounded-xl border border-[#1F2B42] bg-[#0C111C] pl-10 pr-3.5 text-sm text-white placeholder-[#64748B] focus:border-[#2E7BFF] focus:outline-none"
            />
          </div>

          <div
            role="tablist"
            aria-label="Filter by design theme"
            className="flex flex-1 items-center gap-1.5 overflow-x-auto rounded-xl border border-[#1F2B42] bg-[#0C111C] p-1"
          >
            <span className="hidden sm:inline-flex items-center gap-1.5 pl-2 pr-1 text-[11px] font-medium text-[#64748B] shrink-0 whitespace-nowrap">
              <Palette className="h-3.5 w-3.5 text-[#60A5FA]" />
              Theme
            </span>
            {DESIGN_THEME_FILTERS.map((filter) => {
              const active = themeFilter === filter.id;
              return (
                <button
                  key={filter.id}
                  role="tab"
                  type="button"
                  aria-selected={active}
                  onClick={() => setThemeFilter(filter.id)}
                  className={`inline-flex min-h-[34px] items-center gap-2 rounded-lg px-3 py-1.5 text-xs font-medium transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                    active
                      ? 'bg-[#2E7BFF] text-white'
                      : 'text-[#94A3B8] hover:bg-[#111827] hover:text-white'
                  }`}
                >
                  <span
                    aria-hidden="true"
                    className={`h-3 w-3 shrink-0 rounded-full border ${
                      active ? 'border-white/70' : 'border-[#334155]'
                    }`}
                    style={{ background: filter.swatch }}
                  />
                  <span>{filter.label}</span>
                  <span
                    className={`tabular-nums text-[11px] ${
                      active ? 'text-blue-100' : 'text-[#64748B]'
                    }`}
                  >
                    {themeCounts[filter.id]}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* All 11 Design Categories + All + Saved */}
        <div
          role="tablist"
          aria-label="Filter design categories"
          className="flex items-center gap-1.5 overflow-x-auto rounded-xl border border-[#1F2B42] bg-[#0C111C] p-1"
        >
          {CATEGORIES.map((tab) => {
            const active = category === tab;
            const label =
              tab === 'All'
                ? 'All Categories'
                : tab === 'Saved'
                  ? `Saved (${savedCount})`
                  : tab;
            return (
              <button
                key={tab}
                role="tab"
                type="button"
                aria-selected={active}
                onClick={() => setCategory(tab)}
                className={`inline-flex min-h-[34px] items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-medium transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                  active
                    ? 'bg-[#172554] text-[#93C5FD] ring-1 ring-[#2E7BFF]/45'
                    : 'text-[#94A3B8] hover:text-white'
                }`}
              >
                {tab === 'Saved' && (
                  <Bookmark
                    className="h-3 w-3"
                    fill={active || savedCount > 0 ? 'currentColor' : 'none'}
                  />
                )}
                <span>{label}</span>
              </button>
            );
          })}
        </div>

        {/* Subtle theme description & reset */}
        <div className="flex flex-wrap items-center justify-between gap-2 px-1 text-xs text-[#64748B]">
          <span>{activeThemeMeta.description}</span>
          {hasActiveFilters && (
            <button
              type="button"
              onClick={resetFilters}
              className="inline-flex items-center gap-1 text-xs font-medium text-[#60A5FA] hover:text-[#93C5FD] transition-colors cursor-pointer"
            >
              <RotateCcw className="h-3 w-3" />
              Reset filters
            </button>
          )}
        </div>
      </div>

      {/* Gallery grid */}
      {filtered.length === 0 ? (
        <div className="rounded-2xl border border-[#1F2B42] bg-[#0C111C] p-10 text-center space-y-3">
          <p className="text-sm font-medium text-white">
            {category === 'Saved'
              ? 'No saved designs yet'
              : 'No matching designs found'}
          </p>
          <p className="text-xs text-[#94A3B8]">
            {category === 'Saved'
              ? 'Click the bookmark icon on any design card to keep your favourites here.'
              : 'Try switching the design theme, selecting All Categories, or clearing your search.'}
          </p>
          {hasActiveFilters && (
            <button
              type="button"
              onClick={resetFilters}
              className="inline-flex min-h-[36px] items-center gap-1.5 rounded-lg border border-[#2B3B5A] bg-[#111827] px-3.5 py-1.5 text-xs font-medium text-[#E2E8F0] hover:border-[#2E7BFF] hover:text-white transition-colors cursor-pointer"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              Show all designs
            </button>
          )}
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
          {filtered.map((item) => {
            const swatches = item.palettePreview ?? getSchemePalettePreview(item.colorSchemeId);
            const isLightDesign = item.themes?.includes('Light');

            return (
              <article
                key={item.id}
                className="card-hover animate-view-enter flex flex-col overflow-hidden rounded-2xl border border-[#1F2B42] bg-[#0C111C]"
              >
                <button
                  type="button"
                  onClick={() => setPreviewItem(item)}
                  className={`group relative aspect-video w-full overflow-hidden cursor-pointer text-left border-b border-[#1F2B42] ${
                    isLightDesign ? 'bg-[#E0F2FE]' : 'bg-[#06090F]'
                  }`}
                >
                  <SafeImage
                    src={item.imageUrl}
                    alt={item.title}
                    className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                  />
                </button>

                <div className="flex flex-1 flex-col justify-between gap-4 p-5">
                  <div className="space-y-2.5">
                    <div className="flex items-start justify-between gap-3">
                      <div className="min-w-0 space-y-1">
                        <p className="truncate text-[11px] font-medium text-[#60A5FA]">
                          {item.category}
                        </p>
                        <h3 className="text-base font-semibold leading-snug text-white">
                          {item.title}
                        </h3>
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

                    <div className="flex flex-wrap items-center justify-between gap-2 pt-0.5 text-[11px] text-[#64748B]">
                      <div className="flex items-center gap-2 min-w-0">
                        <span
                          className="inline-flex items-center gap-1 shrink-0"
                          aria-label={`Colour palette for ${item.title}`}
                        >
                          {swatches.slice(0, 4).map((hex, index) => (
                            <span
                              key={`${item.id}-sw-${index}`}
                              className="h-2.5 w-2.5 rounded-sm border border-white/15"
                              style={{ backgroundColor: hex }}
                            />
                          ))}
                        </span>
                        <span className="truncate text-[#94A3B8]">
                          {item.themeLabel || item.designStyle}
                        </span>
                      </div>
                      <span className="shrink-0">{item.layoutType || item.designStyle}</span>
                    </div>
                  </div>

                  <div className="flex items-center justify-between gap-2 pt-1">
                    <button
                      type="button"
                      onClick={() => onUseVisual(item, false)}
                      className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg bg-[#2E7BFF] px-3.5 py-1.5 text-xs font-semibold text-white hover:bg-[#1D68EC] transition-colors cursor-pointer whitespace-nowrap"
                    >
                      <Check className="h-3.5 w-3.5" />
                      Select Design
                    </button>
                    <button
                      type="button"
                      onClick={() => setPreviewItem(item)}
                      className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg border border-[#1F2B42] px-3 py-1.5 text-xs font-medium text-[#CBD5E1] hover:border-[#2B3B5A] hover:text-white transition-colors cursor-pointer whitespace-nowrap"
                    >
                      <Eye className="h-3.5 w-3.5 text-[#60A5FA]" />
                      Preview
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      )}

      {/* Large Design Preview modal */}
      {activePreview && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activePreview.title}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
          onClick={() => setPreviewItem(null)}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="animate-fade-in w-full max-w-2xl max-h-[90vh] overflow-y-auto space-y-5 rounded-2xl border border-[#2B3B5A] bg-[#0C111C] p-6 shadow-2xl"
          >
            <div className="flex items-start justify-between gap-4">
              <div className="space-y-1.5">
                <p className="text-xs font-medium text-[#60A5FA]">{activePreview.category}</p>
                <h3 className="text-xl font-semibold text-white">{activePreview.title}</h3>
                <div className="flex flex-wrap items-center gap-2.5 text-xs text-[#94A3B8]">
                  <span className="inline-flex items-center gap-1">
                    {(
                      activePreview.palettePreview ??
                      getSchemePalettePreview(activePreview.colorSchemeId)
                    )
                      .slice(0, 4)
                      .map((hex, idx) => (
                        <span
                          key={`modal-sw-${idx}`}
                          className="h-3 w-3 rounded-sm border border-white/20"
                          style={{ backgroundColor: hex }}
                        />
                      ))}
                  </span>
                  <span>{activePreview.themeLabel || activePreview.designStyle}</span>
                  {activePreview.layoutType && (
                    <>
                      <span aria-hidden="true" className="text-[#475569]">·</span>
                      <span>{activePreview.layoutType}</span>
                    </>
                  )}
                </div>
              </div>
              <button
                type="button"
                onClick={() => setPreviewItem(null)}
                aria-label="Close design preview"
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg text-[#94A3B8] hover:bg-[#172033] hover:text-white cursor-pointer"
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
                {activePreview.sampleCaption}
              </p>
              <SafeImage
                src={activePreview.imageUrl}
                alt={activePreview.title}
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

            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setPreviewItem(null)}
                  className="inline-flex min-h-[40px] items-center gap-1.5 rounded-xl border border-[#1F2B42] px-3.5 py-2 text-xs font-medium text-[#CBD5E1] hover:border-[#2B3B5A] hover:text-white cursor-pointer"
                >
                  <ArrowLeft className="h-3.5 w-3.5" />
                  Back
                </button>
                <button
                  type="button"
                  onClick={() => onToggleSave(activePreview.id)}
                  className="inline-flex min-h-[40px] items-center gap-1.5 rounded-xl border border-[#1F2B42] px-3.5 py-2 text-xs font-medium text-[#CBD5E1] hover:border-[#2B3B5A] hover:text-white cursor-pointer"
                >
                  <Bookmark
                    className="h-3.5 w-3.5 text-[#60A5FA]"
                    fill={activePreview.saved ? 'currentColor' : 'none'}
                  />
                  {activePreview.saved ? 'Saved' : 'Save'}
                </button>
              </div>

              <div className="flex flex-wrap items-center gap-2.5">
                <button
                  type="button"
                  onClick={() => {
                    onUseVisual(activePreview, false);
                    setPreviewItem(null);
                  }}
                  className="inline-flex min-h-[40px] items-center gap-1.5 rounded-xl bg-[#2E7BFF] px-4 py-2 text-xs font-semibold text-white electric-glow hover:bg-[#1D68EC] cursor-pointer"
                >
                  <Check className="h-3.5 w-3.5" />
                  Select Design
                </button>
                <button
                  type="button"
                  onClick={() => {
                    onUseVisual(activePreview, true);
                    setPreviewItem(null);
                  }}
                  className="min-h-[40px] rounded-xl border border-[#2B3B5A] bg-[#111827] px-4 py-2 text-xs font-medium text-[#E2E8F0] hover:border-[#2E7BFF] hover:text-white cursor-pointer"
                >
                  Select Design &amp; Caption
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
