import React, { useEffect, useState } from 'react';
import {
  Bookmark,
  Copy,
  FilePenLine,
  Images,
  Plus,
  Search,
  Trash2,
  X,
} from 'lucide-react';
import type {
  InspirationItem,
  LibraryTemplate,
  PostCategory,
  PostItem,
} from '../types';
import { SafeImage } from './SafeImage';
import { SecurityStatusLabel } from './SecurityStatusLabel';

interface LibraryViewProps {
  templates: LibraryTemplate[];
  drafts: PostItem[];
  savedPosts: PostItem[];
  inspiration: InspirationItem[];
  onUseTemplate: (template: LibraryTemplate) => void;
  onToggleSave: (id: string) => void;
  onAddTemplate: (payload: {
    title: string;
    category: PostCategory;
    description: string;
    content: string;
  }) => void;
  onDeleteTemplate: (id: string) => void;
  onEditDraft: (post: PostItem) => void;
  onUseInspiration: (item: InspirationItem, includeCaption: boolean) => void;
  onToggleSaveInspiration: (id: string) => void;
  onOpenInspiration: () => void;
  onCopyText: (text: string, label?: string) => void;
  onCreateNew?: () => void;
}

type LibraryTab = 'templates' | 'drafts' | 'saved' | 'designs';

const LIBRARY_TABS: Array<{ id: LibraryTab; label: string }> = [
  { id: 'templates', label: 'Templates' },
  { id: 'drafts', label: 'Saved Drafts' },
  { id: 'saved', label: 'Saved Content' },
  { id: 'designs', label: 'Sample Designs' },
];

export const LibraryView: React.FC<LibraryViewProps> = ({
  templates,
  drafts,
  savedPosts,
  inspiration,
  onUseTemplate,
  onToggleSave,
  onAddTemplate,
  onDeleteTemplate,
  onEditDraft,
  onUseInspiration,
  onToggleSaveInspiration,
  onOpenInspiration,
  onCopyText,
  onCreateNew,
}) => {
  const [activeTab, setActiveTab] = useState<LibraryTab>('templates');
  const [search, setSearch] = useState('');
  const [showAddForm, setShowAddForm] = useState(false);
  const [newTitle, setNewTitle] = useState('');
  const [newCategory, setNewCategory] = useState<PostCategory>('Insight');
  const [newDescription, setNewDescription] = useState('');
  const [newContent, setNewContent] = useState('');
  const [formError, setFormError] = useState('');
  const [previewItem, setPreviewItem] = useState<LibraryTemplate | null>(null);

  useEffect(() => {
    if (!previewItem) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setPreviewItem(null);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [previewItem]);

  const query = search.trim().toLowerCase();

  const filteredTemplates = templates.filter(
    (item) =>
      !query ||
      item.title.toLowerCase().includes(query) ||
      item.description.toLowerCase().includes(query) ||
      item.content.toLowerCase().includes(query)
  );

  const filteredDrafts = drafts.filter(
    (item) =>
      !query ||
      item.title.toLowerCase().includes(query) ||
      item.content.toLowerCase().includes(query)
  );

  const filteredSavedPosts = savedPosts.filter(
    (item) =>
      !query ||
      item.title.toLowerCase().includes(query) ||
      item.content.toLowerCase().includes(query)
  );

  const savedDesigns = inspiration.filter((i) => i.saved);
  const displayDesigns = (savedDesigns.length > 0 ? savedDesigns : inspiration).filter(
    (item) =>
      !query ||
      item.title.toLowerCase().includes(query) ||
      item.category.toLowerCase().includes(query)
  );

  const handleCreateTemplate = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle.trim() || !newContent.trim()) {
      setFormError('Add both a template title and starter text.');
      return;
    }
    onAddTemplate({
      title: newTitle.trim(),
      category: newCategory,
      description: newDescription.trim() || 'Custom reusable post outline.',
      content: newContent.trim(),
    });
    setNewTitle('');
    setNewDescription('');
    setNewContent('');
    setNewCategory('Insight');
    setFormError('');
    setShowAddForm(false);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div className="space-y-1">
          <h1 className="text-2xl sm:text-3xl font-semibold tracking-tight text-white">
            My library
          </h1>
          <p className="text-sm text-[#94A3B8]">
            Access templates, saved drafts, processed content, and sample designs in one place.
          </p>
        </div>

        <div className="flex items-center gap-2">
          {activeTab === 'designs' ? (
            <button
              type="button"
              onClick={onOpenInspiration}
              className="inline-flex min-h-[40px] items-center gap-2 rounded-xl bg-[#2E7BFF] px-4 py-2 text-xs font-semibold text-white electric-glow transition-all hover:bg-[#1D68EC] cursor-pointer whitespace-nowrap"
            >
              <Images className="h-4 w-4" />
              Open full gallery
            </button>
          ) : (
            <button
              type="button"
              onClick={() => {
                setActiveTab('templates');
                setShowAddForm((prev) => !prev);
              }}
              className="inline-flex min-h-[40px] items-center gap-2 rounded-xl bg-[#2E7BFF] px-4 py-2 text-xs font-semibold text-white electric-glow transition-all hover:bg-[#1D68EC] cursor-pointer whitespace-nowrap"
            >
              {showAddForm ? <X className="h-4 w-4" /> : <Plus className="h-4 w-4" />}
              {showAddForm ? 'Close form' : 'New template'}
            </button>
          )}
        </div>
      </div>

      {/* Add template form */}
      {showAddForm && (
        <form
          onSubmit={handleCreateTemplate}
          className="animate-view-enter space-y-4 rounded-2xl border border-[#2E7BFF]/40 bg-[#0C111C] p-5 sm:p-6"
        >
          <h2 className="text-base font-semibold text-white">Add reusable template</h2>
          <div className="grid grid-cols-1 sm:grid-cols-12 gap-4">
            <div className="sm:col-span-8 space-y-1">
              <label htmlFor="tpl-title" className="block text-xs font-medium text-[#CBD5E1]">
                Template title
              </label>
              <input
                id="tpl-title"
                type="text"
                value={newTitle}
                onChange={(e) => {
                  setNewTitle(e.target.value);
                  if (formError) setFormError('');
                }}
                placeholder="e.g. Monthly reflection post"
                className="h-10 w-full rounded-xl border border-[#1F2B42] bg-[#06090F] px-3.5 text-sm text-white placeholder-[#64748B] focus:border-[#2E7BFF] focus:outline-none"
              />
            </div>
            <div className="sm:col-span-4 space-y-1">
              <label htmlFor="tpl-cat" className="block text-xs font-medium text-[#CBD5E1]">
                Category
              </label>
              <select
                id="tpl-cat"
                value={newCategory}
                onChange={(e) => setNewCategory(e.target.value as PostCategory)}
                className="h-10 w-full rounded-xl border border-[#1F2B42] bg-[#06090F] px-3 text-sm text-white focus:border-[#2E7BFF] focus:outline-none cursor-pointer"
              >
                <option value="Insight">Insight</option>
                <option value="Story">Story</option>
                <option value="Tip">Tip</option>
                <option value="Carousel">Carousel</option>
                <option value="Announcement">Announcement</option>
              </select>
            </div>
          </div>
          <div className="space-y-1">
            <label htmlFor="tpl-desc" className="block text-xs font-medium text-[#CBD5E1]">
              Short description
            </label>
            <input
              id="tpl-desc"
              type="text"
              value={newDescription}
              onChange={(e) => setNewDescription(e.target.value)}
              placeholder="When should you reach for this framework?"
              className="h-10 w-full rounded-xl border border-[#1F2B42] bg-[#06090F] px-3.5 text-sm text-white placeholder-[#64748B] focus:border-[#2E7BFF] focus:outline-none"
            />
          </div>
          <div className="space-y-1">
            <label htmlFor="tpl-body" className="block text-xs font-medium text-[#CBD5E1]">
              Template text
            </label>
            <textarea
              id="tpl-body"
              rows={4}
              value={newContent}
              onChange={(e) => {
                setNewContent(e.target.value);
                if (formError) setFormError('');
              }}
              placeholder="Use [brackets] for sections you swap out each time…"
              className="w-full rounded-xl border border-[#1F2B42] bg-[#06090F] p-3.5 text-sm text-white placeholder-[#64748B] focus:border-[#2E7BFF] focus:outline-none"
            />
          </div>
          {formError && <p className="text-xs text-rose-300">{formError}</p>}
          <div className="flex items-center justify-end gap-2.5">
            <button
              type="button"
              onClick={() => setShowAddForm(false)}
              className="min-h-[36px] rounded-xl border border-[#1F2B42] px-4 py-1.5 text-xs font-medium text-[#94A3B8] hover:text-white cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="min-h-[36px] rounded-xl bg-[#2E7BFF] px-4 py-1.5 text-xs font-semibold text-white hover:bg-[#1D68EC] cursor-pointer"
            >
              Save template
            </button>
          </div>
        </form>
      )}

      {/* Search & section tabs */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div
          role="tablist"
          aria-label="Library sections"
          className="flex items-center gap-1 overflow-x-auto rounded-xl border border-[#1F2B42] bg-[#0C111C] p-1"
        >
          {LIBRARY_TABS.map((tab) => {
            const active = activeTab === tab.id;
            const count =
              tab.id === 'templates'
                ? templates.length
                : tab.id === 'drafts'
                  ? drafts.length
                  : tab.id === 'saved'
                    ? savedPosts.length
                    : savedDesigns.length || inspiration.length;
            return (
              <button
                key={tab.id}
                role="tab"
                type="button"
                aria-selected={active}
                onClick={() => setActiveTab(tab.id)}
                className={`min-h-[34px] rounded-lg px-3 py-1.5 text-xs font-medium transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                  active ? 'bg-[#2E7BFF] text-white' : 'text-[#94A3B8] hover:text-white'
                }`}
              >
                {tab.label} <span className="font-mono opacity-80">({count})</span>
              </button>
            );
          })}
        </div>

        <div className="relative w-full lg:max-w-xs">
          <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#64748B]" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search library…"
            className="h-10 w-full rounded-xl border border-[#1F2B42] bg-[#0C111C] pl-10 pr-3.5 text-sm text-white placeholder-[#64748B] focus:border-[#2E7BFF] focus:outline-none"
          />
        </div>
      </div>

      {/* Tab 1: Templates */}
      {activeTab === 'templates' && (
        filteredTemplates.length === 0 ? (
          <div className="rounded-2xl border border-[#1F2B42] bg-[#0C111C] p-10 text-center text-sm text-[#94A3B8]">
            No matching templates found.
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {filteredTemplates.map((item) => (
              <article
                key={item.id}
                className="card-hover flex flex-col justify-between gap-4 rounded-2xl border border-[#1F2B42] bg-[#0C111C] p-5"
              >
                <div className="space-y-3">
                  <div className="flex items-start justify-between gap-3">
                    <div className="space-y-1 min-w-0">
                      <p className="text-xs text-[#64748B] tabular-nums">
                        <span className="text-[#60A5FA]">{item.category}</span> · Used {item.usesCount} times
                      </p>
                      <h2 className="text-base font-semibold text-white">{item.title}</h2>
                    </div>
                    <button
                      type="button"
                      onClick={() => onToggleSave(item.id)}
                      aria-label={item.saved ? 'Remove bookmark' : 'Bookmark template'}
                      className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border transition-colors cursor-pointer ${
                        item.saved
                          ? 'border-[#2E7BFF]/50 bg-[#2E7BFF]/15 text-[#60A5FA]'
                          : 'border-[#1F2B42] text-[#64748B] hover:text-white'
                      }`}
                    >
                      <Bookmark className="h-3.5 w-3.5" fill={item.saved ? 'currentColor' : 'none'} />
                    </button>
                  </div>
                  <p className="text-xs text-[#94A3B8] leading-relaxed">{item.description}</p>
                  <button
                    type="button"
                    onClick={() => setPreviewItem(item)}
                    className="w-full rounded-xl border border-[#1F2B42] bg-[#06090F] p-3 text-left text-xs leading-relaxed text-[#CBD5E1] line-clamp-3 whitespace-pre-line hover:border-[#2B3B5A] transition-colors cursor-pointer"
                  >
                    {item.content}
                  </button>
                </div>

                <div className="flex items-center justify-between gap-2 pt-1">
                  <button
                    type="button"
                    onClick={() => onUseTemplate(item)}
                    className="inline-flex min-h-[36px] items-center gap-1.5 rounded-lg bg-[#2E7BFF] px-3.5 py-1.5 text-xs font-semibold text-white hover:bg-[#1D68EC] transition-colors cursor-pointer whitespace-nowrap"
                  >
                    <FilePenLine className="h-3.5 w-3.5" />
                    Use template
                  </button>
                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() => onCopyText(item.content, 'Template copied')}
                      aria-label={`Copy ${item.title}`}
                      className="flex h-8 w-8 items-center justify-center rounded-lg border border-[#1F2B42] text-[#94A3B8] hover:text-white cursor-pointer"
                    >
                      <Copy className="h-3.5 w-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => onDeleteTemplate(item.id)}
                      aria-label={`Delete ${item.title}`}
                      className="flex h-8 w-8 items-center justify-center rounded-lg border border-[#1F2B42] text-[#94A3B8] hover:border-rose-500/40 hover:text-rose-300 cursor-pointer"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )
      )}

      {/* Tab 2: Saved Drafts */}
      {activeTab === 'drafts' && (
        <div className="divide-y divide-[#1F2B42] rounded-2xl border border-[#1F2B42] bg-[#0C111C] overflow-hidden">
          {filteredDrafts.length === 0 ? (
            <div className="p-8 text-center space-y-3">
              <p className="text-sm text-[#94A3B8]">
                {drafts.length === 0 ? 'No saved drafts yet.' : 'No drafts match your search.'}
              </p>
              {drafts.length === 0 && onCreateNew && (
                <button
                  type="button"
                  onClick={onCreateNew}
                  className="inline-flex min-h-[36px] items-center gap-1.5 rounded-lg bg-[#2E7BFF] px-3.5 py-1.5 text-xs font-semibold text-white hover:bg-[#1D68EC] cursor-pointer"
                >
                  <Plus className="h-3.5 w-3.5" />
                  Create New Post
                </button>
              )}
            </div>
          ) : (
            filteredDrafts.map((draft) => (
              <div
                key={draft.id}
                className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-5 hover:bg-[#111827] transition-colors"
              >
                <div className="min-w-0 flex-1 space-y-1">
                  <div className="flex flex-wrap items-center gap-2 text-xs text-[#64748B]">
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
                  <p className="truncate text-sm font-semibold text-white">{draft.title}</p>
                </div>
                <button
                  type="button"
                  onClick={() => onEditDraft(draft)}
                  className="inline-flex min-h-[36px] shrink-0 items-center gap-1.5 rounded-lg bg-[#2E7BFF] px-3.5 py-1.5 text-xs font-semibold text-white hover:bg-[#1D68EC] cursor-pointer"
                >
                  <FilePenLine className="h-3.5 w-3.5" />
                  Open & scan
                </button>
              </div>
            ))
          )}
        </div>
      )}

      {/* Tab 3: Saved Content (processed posts) */}
      {activeTab === 'saved' && (
        <div className="divide-y divide-[#1F2B42] rounded-2xl border border-[#1F2B42] bg-[#0C111C] overflow-hidden">
          {filteredSavedPosts.length === 0 ? (
            <div className="p-8 text-center space-y-3">
              <p className="text-sm text-[#94A3B8]">
                {savedPosts.length === 0
                  ? 'No previously saved posts yet.'
                  : 'No saved posts match your search.'}
              </p>
              {savedPosts.length === 0 && onCreateNew && (
                <button
                  type="button"
                  onClick={onCreateNew}
                  className="inline-flex min-h-[36px] items-center gap-1.5 rounded-lg bg-[#2E7BFF] px-3.5 py-1.5 text-xs font-semibold text-white hover:bg-[#1D68EC] cursor-pointer"
                >
                  <Plus className="h-3.5 w-3.5" />
                  Create New Post
                </button>
              )}
            </div>
          ) : (
            filteredSavedPosts.map((post) => (
              <div
                key={post.id}
                className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-5 hover:bg-[#111827] transition-colors"
              >
                <div className="min-w-0 flex-1 space-y-1">
                  <div className="flex flex-wrap items-center gap-2 text-xs text-[#64748B]">
                    <SecurityStatusLabel status={post.securityStatus} compact />
                    <span aria-hidden="true">·</span>
                    <span>{post.category}</span>
                    <span aria-hidden="true">·</span>
                    <span>{post.publishedAt || post.updatedAt}</span>
                  </div>
                  <p className="truncate text-sm font-semibold text-white">{post.title}</p>
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={() => onCopyText(post.content, 'Post copied')}
                    className="inline-flex min-h-[36px] items-center gap-1.5 rounded-lg border border-[#1F2B42] px-3 py-1.5 text-xs font-medium text-[#CBD5E1] hover:text-white cursor-pointer"
                  >
                    <Copy className="h-3.5 w-3.5" />
                    Copy
                  </button>
                  <button
                    type="button"
                    onClick={() => onEditDraft(post)}
                    className="inline-flex min-h-[36px] items-center gap-1.5 rounded-lg border border-[#2B3B5A] bg-[#111827] px-3 py-1.5 text-xs font-medium text-white hover:border-[#2E7BFF] cursor-pointer"
                  >
                    <FilePenLine className="h-3.5 w-3.5 text-[#60A5FA]" />
                    Reuse
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      )}

      {/* Tab 4: Sample Designs */}
      {activeTab === 'designs' && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {displayDesigns.map((item) => (
            <article
              key={item.id}
              className="card-hover flex flex-col overflow-hidden rounded-2xl border border-[#1F2B42] bg-[#0C111C]"
            >
              <div className="relative aspect-video overflow-hidden bg-[#06090F]">
                <SafeImage src={item.imageUrl} alt={item.title} className="h-full w-full object-cover" />
              </div>
              <div className="flex flex-1 flex-col justify-between gap-3 p-4">
                <div className="space-y-1">
                  <p className="text-[11px] font-medium text-[#60A5FA]">{item.category}</p>
                  <h3 className="text-sm font-semibold text-white">{item.title}</h3>
                </div>
                <div className="flex items-center justify-between gap-2">
                  <button
                    type="button"
                    onClick={() => onUseInspiration(item, false)}
                    className="text-xs font-semibold text-[#60A5FA] hover:text-[#93C5FD] cursor-pointer"
                  >
                    Use visual
                  </button>
                  <button
                    type="button"
                    onClick={() => onToggleSaveInspiration(item.id)}
                    aria-label={item.saved ? 'Unsave design' : 'Save design'}
                    className={`flex h-8 w-8 items-center justify-center rounded-lg border cursor-pointer ${
                      item.saved
                        ? 'border-[#2E7BFF]/50 bg-[#2E7BFF]/15 text-[#60A5FA]'
                        : 'border-[#1F2B42] text-[#64748B] hover:text-white'
                    }`}
                  >
                    <Bookmark className="h-3.5 w-3.5" fill={item.saved ? 'currentColor' : 'none'} />
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      )}

      {/* Template preview modal */}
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
            className="w-full max-w-lg space-y-5 rounded-2xl border border-[#2B3B5A] bg-[#0C111C] p-6 shadow-2xl"
          >
            <div className="flex items-start justify-between gap-4">
              <div className="space-y-1">
                <p className="text-xs text-[#60A5FA]">{previewItem.category}</p>
                <h3 className="text-lg font-semibold text-white">{previewItem.title}</h3>
              </div>
              <button
                type="button"
                onClick={() => setPreviewItem(null)}
                aria-label="Close preview"
                className="flex h-9 w-9 items-center justify-center rounded-lg text-[#94A3B8] hover:bg-[#172033] hover:text-white cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <p className="max-h-[50vh] overflow-y-auto whitespace-pre-wrap rounded-xl border border-[#1F2B42] bg-[#06090F] p-4 text-sm leading-relaxed text-[#E2E8F0]">
              {previewItem.content}
            </p>
            <div className="flex flex-wrap items-center justify-between gap-2.5">
              <button
                type="button"
                onClick={() => setPreviewItem(null)}
                className="min-h-[38px] rounded-xl border border-[#1F2B42] px-4 py-2 text-xs font-medium text-[#94A3B8] hover:text-white cursor-pointer"
              >
                Close
              </button>
              <div className="flex items-center gap-2.5">
                <button
                  type="button"
                  onClick={() => onCopyText(previewItem.content, 'Template copied')}
                  className="min-h-[38px] rounded-xl border border-[#1F2B42] px-4 py-2 text-xs font-medium text-[#CBD5E1] hover:text-white cursor-pointer"
                >
                  Copy text
                </button>
                <button
                  type="button"
                  onClick={() => {
                    onUseTemplate(previewItem);
                    setPreviewItem(null);
                  }}
                  className="min-h-[38px] rounded-xl bg-[#2E7BFF] px-4 py-2 text-xs font-semibold text-white hover:bg-[#1D68EC] cursor-pointer"
                >
                  Use template
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
