import React, { useState } from 'react';
import { Copy, FilePenLine, Plus, Search, Send, Trash2 } from 'lucide-react';
import type { PostItem } from '../types';
import { SecurityStatusLabel } from './SecurityStatusLabel';

interface DraftsViewProps {
  drafts: PostItem[];
  onEditDraft: (draft: PostItem) => void;
  onPublishDraft: (id: string) => void;
  onDuplicateDraft: (draft: PostItem) => void;
  onDeleteDraft: (id: string) => void;
  onCreateNew: () => void;
}

export const DraftsView: React.FC<DraftsViewProps> = ({
  drafts,
  onEditDraft,
  onPublishDraft,
  onDuplicateDraft,
  onDeleteDraft,
  onCreateNew,
}) => {
  const [search, setSearch] = useState('');
  const [sortOrder, setSortOrder] = useState<'newest' | 'title'>('newest');

  const filtered = drafts
    .filter((draft) => {
      const q = search.trim().toLowerCase();
      if (!q) return true;
      return (
        draft.title.toLowerCase().includes(q) ||
        draft.content.toLowerCase().includes(q) ||
        draft.category.toLowerCase().includes(q)
      );
    })
    .sort((a, b) => {
      if (sortOrder === 'title') return a.title.localeCompare(b.title);
      return 0;
    });

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div className="space-y-1">
          <h1 className="text-2xl sm:text-3xl font-semibold tracking-tight text-white">
            Saved drafts
          </h1>
          <p className="text-sm text-[#94A3B8]">
            Unfinished posts ready for scanning, manual editing, or AI enhancement.
          </p>
        </div>

        <button
          type="button"
          onClick={onCreateNew}
          className="inline-flex min-h-[40px] items-center gap-2 rounded-xl bg-[#2E7BFF] px-4 py-2 text-xs font-semibold text-white electric-glow transition-all hover:bg-[#1D68EC] cursor-pointer whitespace-nowrap"
        >
          <Plus className="h-4 w-4" />
          New draft
        </button>
      </div>

      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="relative w-full sm:max-w-xs">
          <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#64748B]" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search drafts…"
            className="h-10 w-full rounded-xl border border-[#1F2B42] bg-[#0C111C] pl-10 pr-3.5 text-sm text-white placeholder-[#64748B] focus:border-[#2E7BFF] focus:outline-none"
          />
        </div>

        <div className="flex items-center gap-2 text-xs text-[#94A3B8]">
          <label htmlFor="draft-sort">Sort by:</label>
          <select
            id="draft-sort"
            value={sortOrder}
            onChange={(e) => setSortOrder(e.target.value as 'newest' | 'title')}
            className="h-9 rounded-lg border border-[#1F2B42] bg-[#0C111C] px-3 text-xs text-white focus:border-[#2E7BFF] focus:outline-none cursor-pointer"
          >
            <option value="newest">Recent first</option>
            <option value="title">Title (A–Z)</option>
          </select>
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="rounded-2xl border border-[#1F2B42] bg-[#0C111C] p-12 text-center space-y-3">
          <p className="text-base font-medium text-white">No drafts found</p>
          <p className="text-sm text-[#94A3B8]">
            {drafts.length === 0
              ? 'Write your first LinkedIn draft to keep ideas organized here.'
              : 'Try a different search keyword to view your saved drafts.'}
          </p>
          {drafts.length === 0 && (
            <button
              type="button"
              onClick={onCreateNew}
              className="mt-2 inline-flex min-h-[40px] items-center gap-2 rounded-xl bg-[#2E7BFF] px-4 py-2 text-sm font-semibold text-white hover:bg-[#1D68EC] cursor-pointer"
            >
              <Plus className="h-4 w-4" />
              Create first draft
            </button>
          )}
        </div>
      ) : (
        <div className="divide-y divide-[#1F2B42] rounded-2xl border border-[#1F2B42] bg-[#0C111C] overflow-hidden">
          {filtered.map((draft) => {
            const words = draft.content.trim() ? draft.content.trim().split(/\s+/).length : 0;
            return (
              <div
                key={draft.id}
                className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 p-5 sm:p-6 transition-colors hover:bg-[#111827]"
              >
                <div className="min-w-0 flex-1 space-y-1.5">
                  <div className="flex flex-wrap items-center gap-2 text-xs text-[#64748B] tabular-nums">
                    <SecurityStatusLabel
                      status={draft.securityStatus}
                      findingsCount={draft.findingsCount}
                      compact
                    />
                    <span aria-hidden="true">·</span>
                    <span className="text-[#60A5FA]">{draft.category}</span>
                    <span aria-hidden="true">·</span>
                    <span>Updated {draft.updatedAt}</span>
                    <span aria-hidden="true">·</span>
                    <span>{words} words</span>
                  </div>
                  <button
                    type="button"
                    onClick={() => onEditDraft(draft)}
                    className="block text-left text-base font-semibold text-white hover:text-[#60A5FA] transition-colors cursor-pointer"
                  >
                    {draft.title}
                  </button>
                  <p className="line-clamp-2 text-sm text-[#94A3B8] leading-relaxed">
                    {draft.content}
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={() => onEditDraft(draft)}
                    className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg border border-[#2B3B5A] bg-[#06090F] px-3.5 py-2 text-xs font-medium text-white hover:border-[#2E7BFF] transition-colors cursor-pointer whitespace-nowrap"
                  >
                    <FilePenLine className="h-3.5 w-3.5 text-[#60A5FA]" />
                    Edit & scan
                  </button>
                  <button
                    type="button"
                    onClick={() => onPublishDraft(draft.id)}
                    className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg bg-[#2E7BFF] px-3.5 py-2 text-xs font-semibold text-white hover:bg-[#1D68EC] transition-colors cursor-pointer whitespace-nowrap"
                  >
                    <Send className="h-3.5 w-3.5" />
                    Move to history
                  </button>
                  <button
                    type="button"
                    onClick={() => onDuplicateDraft(draft)}
                    aria-label={`Duplicate ${draft.title}`}
                    className="flex h-9 w-9 items-center justify-center rounded-lg border border-[#1F2B42] text-[#94A3B8] hover:border-[#2B3B5A] hover:text-white transition-colors cursor-pointer"
                  >
                    <Copy className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => onDeleteDraft(draft.id)}
                    aria-label={`Delete ${draft.title}`}
                    className="flex h-9 w-9 items-center justify-center rounded-lg border border-[#1F2B42] text-[#94A3B8] hover:border-rose-500/40 hover:text-rose-300 transition-colors cursor-pointer"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};
