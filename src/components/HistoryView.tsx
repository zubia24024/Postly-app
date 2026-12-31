import React, { useEffect, useState } from 'react';
import { Copy, Plus, RotateCcw, Search, Trash2, X } from 'lucide-react';
import type { PostCategory, PostItem } from '../types';
import { AnimatedCounter } from './AnimatedCounter';
import { SecurityStatusLabel } from './SecurityStatusLabel';

interface HistoryViewProps {
  posts: PostItem[];
  onReuseAsDraft: (post: PostItem) => void;
  onDeletePost: (id: string) => void;
  onCopyText: (text: string, label?: string) => void;
  onCreateNew?: () => void;
}

const CATEGORIES: Array<'All' | PostCategory> = [
  'All',
  'Insight',
  'Story',
  'Tip',
  'Carousel',
  'Announcement',
];

export const HistoryView: React.FC<HistoryViewProps> = ({
  posts,
  onReuseAsDraft,
  onDeletePost,
  onCopyText,
  onCreateNew,
}) => {
  const [search, setSearch] = useState('');
  const [categoryFilter, setCategoryFilter] = useState<'All' | PostCategory>('All');
  const [selectedPost, setSelectedPost] = useState<PostItem | null>(null);

  useEffect(() => {
    if (!selectedPost) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setSelectedPost(null);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedPost]);

  const filtered = posts.filter((post) => {
    const matchesCat = categoryFilter === 'All' || post.category === categoryFilter;
    const q = search.trim().toLowerCase();
    const matchesSearch =
      !q || post.title.toLowerCase().includes(q) || post.content.toLowerCase().includes(q);
    return matchesCat && matchesSearch;
  });

  const totalImpressions = posts.reduce((sum, p) => sum + (p.impressions ?? 0), 0);
  const clearCount = posts.filter((p) => p.securityStatus === 'green').length;
  const reviewCount = posts.filter(
    (p) => p.securityStatus === 'yellow' || p.securityStatus === 'red'
  ).length;

  return (
    <div className="space-y-6">
      <div className="space-y-1">
        <h1 className="text-2xl sm:text-3xl font-semibold tracking-tight text-white">
          Post history
        </h1>
        <p className="text-sm text-[#94A3B8]">
          Previously processed posts with their security scan status and sample metrics.
        </p>
      </div>

      {/* Summary strip */}
      <div className="grid grid-cols-1 sm:grid-cols-3 divide-y sm:divide-y-0 sm:divide-x divide-[#1F2B42] rounded-2xl border border-[#1F2B42] bg-[#0C111C]">
        <div className="p-5">
          <p className="text-xs font-medium text-[#94A3B8]">Clear by scanner</p>
          <p className="mt-1.5 font-mono text-2xl font-semibold text-emerald-400">
            <AnimatedCounter value={clearCount} />
          </p>
        </div>
        <div className="p-5">
          <p className="text-xs font-medium text-[#94A3B8]">Flagged or reviewed</p>
          <p className="mt-1.5 font-mono text-2xl font-semibold text-amber-400">
            <AnimatedCounter value={reviewCount} />
          </p>
        </div>
        <div className="p-5">
          <p className="text-xs font-medium text-[#94A3B8]">Sample impressions</p>
          <p className="mt-1.5 font-mono text-2xl font-semibold text-[#60A5FA]">
            <AnimatedCounter value={totalImpressions} />
          </p>
        </div>
      </div>

      {/* Filters */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div className="relative w-full lg:max-w-xs">
          <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#64748B]" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search post history…"
            className="h-10 w-full rounded-xl border border-[#1F2B42] bg-[#0C111C] pl-10 pr-3.5 text-sm text-white placeholder-[#64748B] focus:border-[#2E7BFF] focus:outline-none"
          />
        </div>

        <div className="flex items-center gap-1 overflow-x-auto rounded-xl border border-[#1F2B42] bg-[#0C111C] p-1">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setCategoryFilter(cat)}
              className={`min-h-[34px] rounded-lg px-3 py-1.5 text-xs font-medium transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                categoryFilter === cat
                  ? 'bg-[#2E7BFF] text-white'
                  : 'text-[#94A3B8] hover:text-white'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* High-density table */}
      {filtered.length === 0 ? (
        <div className="rounded-2xl border border-[#1F2B42] bg-[#0C111C] p-10 text-center space-y-3">
          <p className="text-sm font-medium text-white">
            {posts.length === 0 ? 'No published posts yet' : 'No posts match your filter'}
          </p>
          <p className="text-xs text-[#94A3B8]">
            {posts.length === 0
              ? 'Create, scan, and review a post to build your history here.'
              : 'Adjust your search query or save a processed post from Create Post.'}
          </p>
          {posts.length === 0 && onCreateNew ? (
            <button
              type="button"
              onClick={onCreateNew}
              className="mt-1 inline-flex min-h-[38px] items-center gap-1.5 rounded-xl bg-[#2E7BFF] px-4 py-2 text-xs font-semibold text-white hover:bg-[#1D68EC] cursor-pointer"
            >
              <Plus className="h-3.5 w-3.5" />
              Create New Post
            </button>
          ) : (
            (search.trim() !== '' || categoryFilter !== 'All') && (
              <button
                type="button"
                onClick={() => {
                  setSearch('');
                  setCategoryFilter('All');
                }}
                className="mt-1 inline-flex min-h-[36px] items-center gap-1.5 rounded-lg border border-[#2B3B5A] bg-[#111827] px-3.5 py-1.5 text-xs font-medium text-[#E2E8F0] hover:border-[#2E7BFF] hover:text-white cursor-pointer"
              >
                Reset filters
              </button>
            )
          )}
        </div>
      ) : (
        <div className="overflow-x-auto rounded-2xl border border-[#1F2B42] bg-[#0C111C]">
          <table className="w-full min-w-[740px] border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-[#1F2B42] text-xs font-medium text-[#64748B]">
                <th className="px-5 py-3.5 font-medium">Post</th>
                <th className="px-5 py-3.5 font-medium">Security status</th>
                <th className="px-5 py-3.5 font-medium">Category</th>
                <th className="px-5 py-3.5 font-medium">Date</th>
                <th className="px-5 py-3.5 text-right font-medium">Impressions</th>
                <th className="px-5 py-3.5 text-right font-medium">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#1F2B42]">
              {filtered.map((post) => (
                <tr key={post.id} className="transition-colors hover:bg-[#111827]">
                  <td className="px-5 py-4 max-w-[260px]">
                    <button
                      type="button"
                      onClick={() => setSelectedPost(post)}
                      className="block max-w-full truncate text-left font-medium text-white hover:text-[#60A5FA] transition-colors cursor-pointer"
                    >
                      {post.title}
                    </button>
                  </td>
                  <td className="px-5 py-4">
                    <SecurityStatusLabel
                      status={post.securityStatus}
                      findingsCount={post.findingsCount}
                      compact
                    />
                  </td>
                  <td className="px-5 py-4 text-xs text-[#94A3B8]">{post.category}</td>
                  <td className="px-5 py-4 text-xs text-[#94A3B8] tabular-nums whitespace-nowrap">
                    {post.publishedAt || post.updatedAt}
                  </td>
                  <td className="px-5 py-4 text-right font-mono text-xs text-[#E2E8F0] tabular-nums">
                    {(post.impressions ?? 0).toLocaleString()}
                  </td>
                  <td className="px-5 py-4">
                    <div className="flex items-center justify-end gap-1.5">
                      <button
                        type="button"
                        onClick={() => onReuseAsDraft(post)}
                        title="Reuse as draft"
                        aria-label={`Reuse ${post.title} as draft`}
                        className="flex h-8 w-8 items-center justify-center rounded-lg border border-[#1F2B42] text-[#94A3B8] hover:border-[#2E7BFF] hover:text-[#60A5FA] transition-colors cursor-pointer"
                      >
                        <RotateCcw className="h-3.5 w-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={() => onCopyText(post.content, 'Post copied')}
                        aria-label={`Copy ${post.title}`}
                        className="flex h-8 w-8 items-center justify-center rounded-lg border border-[#1F2B42] text-[#94A3B8] hover:border-[#2B3B5A] hover:text-white transition-colors cursor-pointer"
                      >
                        <Copy className="h-3.5 w-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={() => onDeletePost(post.id)}
                        aria-label={`Delete ${post.title}`}
                        className="flex h-8 w-8 items-center justify-center rounded-lg border border-[#1F2B42] text-[#94A3B8] hover:border-rose-500/40 hover:text-rose-300 transition-colors cursor-pointer"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* Post detail modal */}
      {selectedPost && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={selectedPost.title}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
          onClick={() => setSelectedPost(null)}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-lg space-y-5 rounded-2xl border border-[#2B3B5A] bg-[#0C111C] p-6 shadow-2xl"
          >
            <div className="flex items-start justify-between gap-4">
              <div className="space-y-1.5">
                <SecurityStatusLabel
                  status={selectedPost.securityStatus}
                  findingsCount={selectedPost.findingsCount}
                />
                <h3 className="text-xl font-semibold text-white">{selectedPost.title}</h3>
                <p className="text-xs text-[#64748B] tabular-nums">
                  {selectedPost.category} · {selectedPost.publishedAt || selectedPost.updatedAt}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setSelectedPost(null)}
                aria-label="Close post details"
                className="flex h-9 w-9 items-center justify-center rounded-lg text-[#94A3B8] hover:bg-[#172033] hover:text-white cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="grid grid-cols-3 gap-3 border-y border-[#1F2B42] py-3.5 text-center">
              <div>
                <p className="text-xs text-[#64748B]">Impressions</p>
                <p className="font-mono text-base font-semibold text-[#60A5FA] tabular-nums">
                  {(selectedPost.impressions ?? 0).toLocaleString()}
                </p>
              </div>
              <div>
                <p className="text-xs text-[#64748B]">Likes</p>
                <p className="font-mono text-base font-semibold text-white tabular-nums">
                  {(selectedPost.likes ?? 0).toLocaleString()}
                </p>
              </div>
              <div>
                <p className="text-xs text-[#64748B]">Comments</p>
                <p className="font-mono text-base font-semibold text-white tabular-nums">
                  {(selectedPost.comments ?? 0).toLocaleString()}
                </p>
              </div>
            </div>

            <p className="max-h-[45vh] overflow-y-auto whitespace-pre-wrap rounded-xl border border-[#1F2B42] bg-[#06090F] p-4 text-sm leading-relaxed text-[#E2E8F0]">
              {selectedPost.content}
            </p>

            <div className="flex flex-wrap items-center justify-between gap-2.5">
              <button
                type="button"
                onClick={() => setSelectedPost(null)}
                className="min-h-[40px] rounded-xl border border-[#1F2B42] px-4 py-2 text-xs font-medium text-[#94A3B8] hover:text-white cursor-pointer"
              >
                Close
              </button>
              <div className="flex items-center gap-2.5">
                <button
                  type="button"
                  onClick={() => onCopyText(selectedPost.content, 'Post copied')}
                  className="min-h-[40px] rounded-xl border border-[#1F2B42] px-4 py-2 text-xs font-medium text-[#CBD5E1] hover:text-white cursor-pointer"
                >
                  Copy text
                </button>
                <button
                  type="button"
                  onClick={() => {
                    onReuseAsDraft(selectedPost);
                    setSelectedPost(null);
                  }}
                  className="min-h-[40px] rounded-xl bg-[#2E7BFF] px-4 py-2 text-xs font-semibold text-white hover:bg-[#1D68EC] cursor-pointer"
                >
                  Reuse as draft
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
