import React, { useEffect, useRef, useState } from 'react';
import {
  AlertTriangle,
  Bookmark,
  Check,
  CheckCircle2,
  Copy,
  Image as ImageIcon,
  MessageSquare,
  PencilLine,
  Repeat2,
  RotateCcw,
  ScanSearch,
  Send,
  ShieldAlert,
  Sparkles,
  ThumbsUp,
  Trash2,
  X,
} from 'lucide-react';
import { APP_IMAGES } from '../data/sampleData';
import type {
  PostCategory,
  PostItem,
  ScanResult,
  SecurityStatus,
  UserProfile,
  WorkspacePreferences,
} from '../types';
import { enhancePostWithAI, type EnhancementOutput } from '../utils/postEnhancer';
import { SAMPLE_RISKY_POST, scanPostContent } from '../utils/securityScanner';
import { SafeImage } from './SafeImage';
import { SecurityStatusLabel } from './SecurityStatusLabel';

interface CreatePostViewProps {
  user: UserProfile;
  preferences: WorkspacePreferences;
  editingDraft: PostItem | null;
  onSaveDraft: (payload: {
    id?: string;
    title: string;
    content: string;
    category: PostCategory;
    hasCoverImage: boolean;
    selectedImageUrl?: string;
    selectedImageTitle?: string;
    securityStatus: SecurityStatus;
    findingsCount: number;
    aiEnhancedContent?: string;
  }) => void;
  onPublishPost: (payload: {
    id?: string;
    title: string;
    content: string;
    category: PostCategory;
    hasCoverImage: boolean;
    selectedImageUrl?: string;
    selectedImageTitle?: string;
    securityStatus: SecurityStatus;
    findingsCount: number;
    aiEnhancedContent?: string;
  }) => void;
  onOpenInspiration: () => void;
  onCopyText: (text: string, label?: string) => void;
  onClearEditing: () => void;
}

const CATEGORIES: PostCategory[] = ['Insight', 'Story', 'Tip', 'Carousel', 'Announcement'];
const MAX_LINKEDIN_CHARS = 3000;

function renderHighlightedText(text: string, scanResult: ScanResult): React.ReactNode {
  if (!scanResult.findings.length) {
    return <span>{text}</span>;
  }

  const nodes: React.ReactNode[] = [];
  let cursor = 0;

  for (const finding of scanResult.findings) {
    if (finding.start > cursor) {
      nodes.push(
        <React.Fragment key={`txt-${cursor}`}>
          {text.slice(cursor, finding.start)}
        </React.Fragment>
      );
    }

    const highlightClass =
      finding.severity === 'high'
        ? 'rounded bg-rose-500/25 px-1 py-0.5 text-rose-100 underline decoration-rose-400 decoration-2 underline-offset-2'
        : 'rounded bg-amber-500/20 px-1 py-0.5 text-amber-100 underline decoration-amber-400 decoration-2 underline-offset-2';

    nodes.push(
      <mark key={finding.id} title={`${finding.category}: ${finding.reason}`} className={highlightClass}>
        {text.slice(finding.start, finding.end)}
      </mark>
    );

    cursor = finding.end;
  }

  if (cursor < text.length) {
    nodes.push(<React.Fragment key={`txt-end-${cursor}`}>{text.slice(cursor)}</React.Fragment>);
  }

  return nodes;
}

export const CreatePostView: React.FC<CreatePostViewProps> = ({
  user,
  preferences,
  editingDraft,
  onSaveDraft,
  onPublishPost,
  onOpenInspiration,
  onCopyText,
  onClearEditing,
}) => {
  const textareaRef = useRef<HTMLTextAreaElement | null>(null);

  const [title, setTitle] = useState(editingDraft?.title ?? '');
  const [category, setCategory] = useState<PostCategory>(editingDraft?.category ?? 'Insight');
  const [content, setContent] = useState(editingDraft?.content ?? '');
  const [selectedImageUrl, setSelectedImageUrl] = useState<string | undefined>(
    editingDraft?.selectedImageUrl ?? (editingDraft?.hasCoverImage ? APP_IMAGES.editorialCover : undefined)
  );
  const [selectedImageTitle, setSelectedImageTitle] = useState<string | undefined>(
    editingDraft?.selectedImageTitle ?? (editingDraft?.hasCoverImage ? 'Editorial Prism Desk' : undefined)
  );

  const [isScanning, setIsScanning] = useState(false);
  const [scanResult, setScanResult] = useState<ScanResult | null>(null);
  const [isEnhancing, setIsEnhancing] = useState(false);
  const [enhancement, setEnhancement] = useState<EnhancementOutput | null>(
    editingDraft?.aiEnhancedContent
      ? {
          enhancedContent: editingDraft.aiEnhancedContent,
          changesSummary: ['Previously generated suggestion kept separate from your original text.'],
          sanitizedCount: 0,
        }
      : null
  );
  const [manualEditActive, setManualEditActive] = useState(false);
  const [previewSource, setPreviewSource] = useState<'original' | 'enhanced'>('original');
  const [error, setError] = useState('');
  const [copiedKey, setCopiedKey] = useState<'original' | 'enhanced' | null>(null);

  useEffect(() => {
    if (editingDraft) {
      setTitle(editingDraft.title);
      setCategory(editingDraft.category);
      setContent(editingDraft.content);
      setSelectedImageUrl(
        editingDraft.selectedImageUrl ??
          (editingDraft.hasCoverImage ? APP_IMAGES.editorialCover : undefined)
      );
      setSelectedImageTitle(
        editingDraft.selectedImageTitle ??
          (editingDraft.hasCoverImage ? 'Editorial Prism Desk' : undefined)
      );
      setScanResult(null);
      setEnhancement(
        editingDraft.aiEnhancedContent
          ? {
              enhancedContent: editingDraft.aiEnhancedContent,
              changesSummary: ['Previously saved AI suggestion kept separate from your original post.'],
              sanitizedCount: 0,
            }
          : null
      );
      setManualEditActive(false);
      setPreviewSource('original');
      setError('');
    }
  }, [editingDraft]);

  const charCount = content.length;
  const wordCount = content.trim() ? content.trim().split(/\s+/).length : 0;
  const isOverLimit = charCount > MAX_LINKEDIN_CHARS;
  const isNearLimit = preferences.showCharWarning && charCount > 2600 && !isOverLimit;

  const deriveTitle = (fallbackText?: string): string => {
    const trimmed = title.trim();
    if (trimmed) return trimmed;
    const base = (fallbackText ?? content).trim().split('\n')[0] || 'Untitled post';
    return base.length > 58 ? `${base.slice(0, 58).trim()}…` : base;
  };

  const handleScanPost = () => {
    if (!content.trim()) {
      setError('Write or paste your LinkedIn post before scanning.');
      return;
    }
    setError('');
    setIsScanning(true);
    window.setTimeout(() => {
      const result = scanPostContent(content);
      setScanResult(result);
      setIsScanning(false);
    }, 520);
  };

  const handleLoadSampleRisky = () => {
    setTitle('Project Apollo sprint update');
    setCategory('Announcement');
    setContent(SAMPLE_RISKY_POST);
    setScanResult(null);
    setEnhancement(null);
    setManualEditActive(false);
    setPreviewSource('original');
    setError('');
  };

  const handleEnhanceWithAI = () => {
    if (!content.trim()) {
      setError('Write something first before enhancing.');
      return;
    }
    const activeScan = scanResult ?? scanPostContent(content);
    if (!scanResult) setScanResult(activeScan);

    setIsEnhancing(true);
    window.setTimeout(() => {
      const output = enhancePostWithAI(content, activeScan);
      setEnhancement(output);
      setPreviewSource('enhanced');
      setIsEnhancing(false);
    }, 500);
  };

  const handleEditMyself = () => {
    setManualEditActive(true);
    setPreviewSource('original');
    textareaRef.current?.focus();
    textareaRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' });
  };

  const handleRemoveFindingFromOriginal = (findingId: string) => {
    if (!scanResult) return;
    const target = scanResult.findings.find((f) => f.id === findingId);
    if (!target) return;

    const updated =
      content.slice(0, target.start) +
      (target.severity === 'high' ? '[removed]' : target.redactedPlaceholder) +
      content.slice(target.end);

    setContent(updated);
    // Automatically re-scan updated content so highlights stay exact
    setScanResult(scanPostContent(updated));
  };

  const handleSave = (
    targetStatus: 'draft' | 'published',
    useEnhancedVersion = false
  ) => {
    const textToSave = useEnhancedVersion && enhancement
      ? enhancement.enhancedContent
      : content;

    if (!textToSave.trim()) {
      setError('Write something in the editor before saving.');
      return;
    }
    if (textToSave.length > MAX_LINKEDIN_CHARS) {
      setError(`LinkedIn posts must stay under ${MAX_LINKEDIN_CHARS.toLocaleString()} characters.`);
      return;
    }

    const resultForSave = scanPostContent(textToSave);
    const payload = {
      id:
        !useEnhancedVersion && editingDraft?.status === 'draft' && editingDraft.id
          ? editingDraft.id
          : undefined,
      title: useEnhancedVersion
        ? `${deriveTitle(content)} (AI Enhanced)`
        : deriveTitle(textToSave),
      content: textToSave.trim(),
      category,
      hasCoverImage: Boolean(selectedImageUrl),
      selectedImageUrl,
      selectedImageTitle,
      securityStatus: resultForSave.status as SecurityStatus,
      findingsCount: resultForSave.findings.length,
      aiEnhancedContent: !useEnhancedVersion ? enhancement?.enhancedContent : undefined,
    };

    if (targetStatus === 'published') {
      onPublishPost(payload);
    } else {
      onSaveDraft(payload);
    }
  };

  const handleReset = () => {
    setTitle('');
    setCategory('Insight');
    setContent('');
    setSelectedImageUrl(undefined);
    setSelectedImageTitle(undefined);
    setScanResult(null);
    setEnhancement(null);
    setManualEditActive(false);
    setPreviewSource('original');
    setError('');
    onClearEditing();
  };

  const handleCopy = (text: string, key: 'original' | 'enhanced', label: string) => {
    if (!text.trim()) {
      setError('Nothing to copy yet.');
      return;
    }
    onCopyText(text, label);
    setCopiedKey(key);
    window.setTimeout(() => setCopiedKey(null), 1800);
  };

  const activePreviewText =
    previewSource === 'enhanced' && enhancement
      ? enhancement.enhancedContent.trim()
      : content.trim();

  const statusMeta =
    scanResult?.status === 'red'
      ? {
          container: 'border-rose-500/40 bg-rose-500/8',
          icon: <ShieldAlert className="h-5 w-5 shrink-0 text-rose-400" />,
          heading: 'Red · Potentially confidential information detected',
          headingColor: 'text-rose-300',
        }
      : scanResult?.status === 'yellow'
        ? {
            container: 'border-amber-500/40 bg-amber-500/8',
            icon: <AlertTriangle className="h-5 w-5 shrink-0 text-amber-400" />,
            heading: 'Yellow · Content needs further review',
            headingColor: 'text-amber-300',
          }
        : {
            container: 'border-emerald-500/35 bg-emerald-500/8',
            icon: <CheckCircle2 className="h-5 w-5 shrink-0 text-emerald-400" />,
            heading: 'Green · No issues detected by the available scanner',
            headingColor: 'text-emerald-300',
          };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div className="space-y-1">
          <h1 className="text-2xl sm:text-3xl font-semibold tracking-tight text-white">
            {editingDraft?.status === 'draft' && editingDraft.id ? 'Edit & scan draft' : 'Create & scan post'}
          </h1>
          <p className="text-sm text-[#94A3B8]">
            Write freely, scan for sensitive details, and compare manual edits with a separate AI-enhanced version.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={handleLoadSampleRisky}
            className="inline-flex min-h-[38px] items-center gap-1.5 rounded-xl border border-[#2B3B5A] bg-[#0C111C] px-3.5 py-2 text-xs font-medium text-[#93C5FD] hover:border-[#2E7BFF] hover:text-white transition-colors cursor-pointer whitespace-nowrap"
          >
            Try sample post
          </button>
          <button
            type="button"
            onClick={handleReset}
            className="inline-flex min-h-[38px] items-center gap-1.5 rounded-xl border border-[#1F2B42] bg-[#0C111C] px-3.5 py-2 text-xs font-medium text-[#94A3B8] hover:border-[#2B3B5A] hover:text-white transition-colors cursor-pointer whitespace-nowrap"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            Clear
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 items-start">
        {/* Left main workspace column */}
        <div className="xl:col-span-7 space-y-6">
          {/* Original post editor card */}
          <section className="space-y-4 rounded-2xl border border-[#1F2B42] bg-[#0C111C] p-5 sm:p-6">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <h2 className="text-sm font-semibold text-white">Original post editor</h2>
                {manualEditActive && (
                  <span className="text-xs font-medium text-[#60A5FA]">· Manual edit mode</span>
                )}
              </div>
              <SecurityStatusLabel
                status={scanResult ? scanResult.status : editingDraft?.securityStatus ?? 'unscanned'}
                findingsCount={scanResult?.findings.length ?? editingDraft?.findingsCount}
                compact
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-12 gap-3.5">
              <div className="sm:col-span-8 space-y-1">
                <label htmlFor="post-title" className="block text-xs font-medium text-[#CBD5E1]">
                  Internal title (optional)
                </label>
                <input
                  id="post-title"
                  type="text"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="e.g. Quarterly product update"
                  className="h-10 w-full rounded-xl border border-[#1F2B42] bg-[#06090F] px-3.5 text-sm text-white placeholder-[#64748B] focus:border-[#2E7BFF] focus:outline-none focus:ring-2 focus:ring-[#2E7BFF]/20"
                />
              </div>

              <div className="sm:col-span-4 space-y-1">
                <label htmlFor="post-category" className="block text-xs font-medium text-[#CBD5E1]">
                  Category
                </label>
                <select
                  id="post-category"
                  value={category}
                  onChange={(e) => setCategory(e.target.value as PostCategory)}
                  className="h-10 w-full rounded-xl border border-[#1F2B42] bg-[#06090F] px-3 text-sm text-white focus:border-[#2E7BFF] focus:outline-none cursor-pointer"
                >
                  {CATEGORIES.map((cat) => (
                    <option key={cat} value={cat} className="bg-[#0C111C] text-white">
                      {cat}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="space-y-2">
              <label htmlFor="post-body" className="sr-only">
                Post content
              </label>
              <textarea
                ref={textareaRef}
                id="post-body"
                rows={10}
                value={content}
                onChange={(e) => {
                  setContent(e.target.value);
                  if (error) setError('');
                  // Keep previous scan visible only until re-scan if editing manually; reset offsets gracefully
                  if (scanResult && !manualEditActive) {
                    setScanResult(null);
                  } else if (scanResult && manualEditActive) {
                    setScanResult(scanPostContent(e.target.value));
                  }
                }}
                placeholder="Write personal thoughts, professional experiences, company announcements, achievements, or project updates…"
                className="w-full resize-y rounded-xl border border-[#1F2B42] bg-[#06090F] p-4 text-sm leading-relaxed text-white placeholder-[#64748B] focus:border-[#2E7BFF] focus:outline-none focus:ring-2 focus:ring-[#2E7BFF]/20"
              />
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs tabular-nums">
                <span className="text-[#64748B]">
                  {wordCount} {wordCount === 1 ? 'word' : 'words'} · Tone: {preferences.defaultTone}
                </span>
                <span
                  className={
                    isOverLimit
                      ? 'font-semibold text-rose-400'
                      : isNearLimit
                        ? 'font-medium text-amber-400'
                        : 'text-[#64748B]'
                  }
                >
                  {charCount.toLocaleString()} / {MAX_LINKEDIN_CHARS.toLocaleString()} characters
                </span>
              </div>
            </div>

            {/* Selected visual strip */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#1F2B42] pt-3.5">
              {selectedImageUrl ? (
                <div className="flex items-center gap-3 min-w-0">
                  <SafeImage
                    src={selectedImageUrl}
                    alt={selectedImageTitle || 'Selected post visual'}
                    className="h-10 w-16 shrink-0 rounded-lg border border-[#2B3B5A] object-cover"
                  />
                  <div className="min-w-0">
                    <p className="truncate text-xs font-medium text-white">
                      {selectedImageTitle || 'Attached visual'}
                    </p>
                    <button
                      type="button"
                      onClick={onOpenInspiration}
                      className="text-[11px] text-[#60A5FA] hover:text-[#93C5FD] cursor-pointer"
                    >
                      Change visual
                    </button>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      setSelectedImageUrl(undefined);
                      setSelectedImageTitle(undefined);
                    }}
                    aria-label="Remove attached visual"
                    className="flex h-8 w-8 items-center justify-center rounded-lg border border-[#1F2B42] text-[#94A3B8] hover:text-rose-300 cursor-pointer"
                  >
                    <X className="h-3.5 w-3.5" />
                  </button>
                </div>
              ) : (
                <button
                  type="button"
                  onClick={onOpenInspiration}
                  className="inline-flex min-h-[36px] items-center gap-1.5 rounded-lg border border-[#1F2B42] bg-[#111827] px-3 py-1.5 text-xs font-medium text-[#CBD5E1] hover:border-[#2E7BFF]/60 hover:text-white transition-colors cursor-pointer whitespace-nowrap"
                >
                  <ImageIcon className="h-3.5 w-3.5 text-[#60A5FA]" />
                  Add visual from gallery
                </button>
              )}

              <button
                type="button"
                onClick={handleScanPost}
                disabled={isScanning}
                className="inline-flex min-h-[42px] items-center gap-2 rounded-xl bg-[#2E7BFF] px-5 py-2.5 text-sm font-semibold text-white electric-glow transition-all hover:bg-[#1D68EC] disabled:opacity-65 cursor-pointer whitespace-nowrap"
              >
                <ScanSearch className="h-4 w-4" />
                {isScanning ? 'Scanning…' : 'Scan My Post'}
              </button>
            </div>

            {isScanning && (
              <div className="space-y-1.5 pt-1">
                <div className="h-1.5 w-full overflow-hidden rounded-full bg-[#151D2E]">
                  <div className="animate-scan-sweep h-full w-1/3 rounded-full bg-[#2E7BFF]" />
                </div>
                <p className="text-xs text-[#94A3B8]">
                  Checking for credentials, API keys, emails, and confidential wording…
                </p>
              </div>
            )}

            {error && (
              <p
                role="alert"
                className="rounded-xl border border-rose-500/35 bg-rose-500/10 px-4 py-2.5 text-xs text-rose-200"
              >
                {error}
              </p>
            )}
          </section>

          {/* Confidential detection results panel */}
          {scanResult && !isScanning && (
            <section
              aria-label="Security scan report"
              className={`animate-view-enter space-y-5 rounded-2xl border p-5 sm:p-6 ${statusMeta.container}`}
            >
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div className="flex items-start gap-3">
                  {statusMeta.icon}
                  <div className="space-y-1">
                    <h2 className={`text-sm font-semibold ${statusMeta.headingColor}`}>
                      {statusMeta.heading}
                    </h2>
                    <p className="text-xs text-[#CBD5E1] leading-relaxed">
                      {scanResult.findings.length === 0
                        ? 'No obvious credentials, tokens, emails, or flagged terms matched. Review context manually before sharing.'
                        : `${scanResult.findings.length} ${
                            scanResult.findings.length === 1 ? 'item' : 'items'
                          } flagged at ${scanResult.scannedAt}. Review the highlighted text below before choosing how to proceed.`}
                    </p>
                  </div>
                </div>
              </div>

              {/* Highlighted original text snapshot */}
              {scanResult.findings.length > 0 && (
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-xs text-[#94A3B8]">
                    <span className="font-medium text-[#E2E8F0]">Highlighted scan view</span>
                    <span>Red = confidential · Yellow = review</span>
                  </div>
                  <div className="max-h-60 overflow-y-auto whitespace-pre-wrap break-words rounded-xl border border-[#1F2B42] bg-[#06090F] p-4 text-sm leading-relaxed text-[#E2E8F0]">
                    {renderHighlightedText(content, scanResult)}
                  </div>
                </div>
              )}

              {/* Individual finding details */}
              {scanResult.findings.length > 0 && (
                <div className="divide-y divide-[#1F2B42] rounded-xl border border-[#1F2B42] bg-[#06090F]/80 overflow-hidden">
                  {scanResult.findings.map((finding) => (
                    <div
                      key={finding.id}
                      className="flex flex-col sm:flex-row sm:items-start justify-between gap-3 p-4"
                    >
                      <div className="min-w-0 flex-1 space-y-1">
                        <div className="flex flex-wrap items-center gap-2 text-xs">
                          <span
                            className={`font-semibold ${
                              finding.severity === 'high' ? 'text-rose-400' : 'text-amber-400'
                            }`}
                          >
                            {finding.category}
                          </span>
                          <span aria-hidden="true" className="text-[#475569]">·</span>
                          <code className="truncate max-w-[240px] font-mono text-[11px] text-white bg-[#111827] px-1.5 py-0.5 rounded">
                            {finding.match}
                          </code>
                        </div>
                        <p className="text-xs text-[#CBD5E1]">{finding.reason}</p>
                        <p className="text-[11px] text-[#94A3B8]">{finding.warning}</p>
                      </div>

                      <button
                        type="button"
                        onClick={() => handleRemoveFindingFromOriginal(finding.id)}
                        className="inline-flex min-h-[32px] shrink-0 items-center gap-1 rounded-lg border border-[#1F2B42] bg-[#0C111C] px-2.5 py-1 text-[11px] font-medium text-[#CBD5E1] hover:border-rose-500/45 hover:text-rose-200 transition-colors cursor-pointer whitespace-nowrap"
                      >
                        <Trash2 className="h-3 w-3" />
                        Replace flagged
                      </button>
                    </div>
                  ))}
                </div>
              )}

              {/* Two clear post improvement options */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                <button
                  type="button"
                  onClick={handleEnhanceWithAI}
                  disabled={isEnhancing}
                  className="flex min-h-[44px] items-center justify-center gap-2 rounded-xl bg-[#2E7BFF] px-4 py-2.5 text-sm font-semibold text-white electric-glow transition-all hover:bg-[#1D68EC] disabled:opacity-65 cursor-pointer whitespace-nowrap"
                >
                  <Sparkles className="h-4 w-4" />
                  {isEnhancing ? 'Enhancing…' : 'Enhance with AI'}
                </button>
                <button
                  type="button"
                  onClick={handleEditMyself}
                  className="flex min-h-[44px] items-center justify-center gap-2 rounded-xl border border-[#2B3B5A] bg-[#0C111C] px-4 py-2.5 text-sm font-medium text-[#E2E8F0] transition-colors hover:border-[#2E7BFF] hover:text-white cursor-pointer whitespace-nowrap"
                >
                  <PencilLine className="h-4 w-4 text-[#60A5FA]" />
                  Edit Myself
                </button>
              </div>

              <p className="text-[11px] text-[#94A3B8] leading-relaxed">
                {scanResult.disclaimer}
              </p>
            </section>
          )}

          {/* Option A – Separate AI-Enhanced Comparison Panel */}
          {enhancement && (
            <section
              aria-label="AI enhanced suggestion"
              className="animate-view-enter space-y-4 rounded-2xl border border-[#2E7BFF]/45 bg-[#0C111C] p-5 sm:p-6 electric-glow-subtle"
            >
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <Sparkles className="h-4 w-4 text-[#60A5FA]" />
                    <h2 className="text-sm font-semibold text-white">
                      AI-Enhanced Version (kept separate from original)
                    </h2>
                  </div>
                  <p className="text-xs text-[#94A3B8]">
                    Compare this simulated enhanced version with your original editor above. Your original content has not been overwritten.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setEnhancement(null);
                    setPreviewSource('original');
                  }}
                  aria-label="Dismiss enhanced version"
                  className="flex h-8 w-8 items-center justify-center rounded-lg text-[#94A3B8] hover:bg-[#172033] hover:text-white cursor-pointer"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <div className="whitespace-pre-wrap break-words rounded-xl border border-[#1F2B42] bg-[#06090F] p-4 text-sm leading-relaxed text-[#E2E8F0]">
                {enhancement.enhancedContent}
              </div>

              <ul className="space-y-1 text-xs text-[#94A3B8]">
                {enhancement.changesSummary.map((line, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#60A5FA]" />
                    <span>{line}</span>
                  </li>
                ))}
              </ul>

              <div className="flex flex-wrap items-center gap-2.5 pt-1">
                <button
                  type="button"
                  onClick={() => handleSave('published', true)}
                  className="inline-flex min-h-[38px] items-center gap-1.5 rounded-xl bg-[#2E7BFF] px-4 py-2 text-xs font-semibold text-white hover:bg-[#1D68EC] transition-colors cursor-pointer whitespace-nowrap"
                >
                  <Send className="h-3.5 w-3.5" />
                  Save enhanced to history
                </button>
                <button
                  type="button"
                  onClick={() => handleSave('draft', true)}
                  className="inline-flex min-h-[38px] items-center gap-1.5 rounded-xl border border-[#2B3B5A] bg-[#111827] px-3.5 py-2 text-xs font-medium text-[#E2E8F0] hover:border-[#2E7BFF] hover:text-white transition-colors cursor-pointer whitespace-nowrap"
                >
                  <Bookmark className="h-3.5 w-3.5 text-[#60A5FA]" />
                  Save as new draft
                </button>
                <button
                  type="button"
                  onClick={() =>
                    handleCopy(enhancement.enhancedContent, 'enhanced', 'Enhanced version copied')
                  }
                  className="inline-flex min-h-[38px] items-center gap-1.5 rounded-xl border border-[#1F2B42] px-3.5 py-2 text-xs font-medium text-[#CBD5E1] hover:text-white transition-colors cursor-pointer whitespace-nowrap"
                >
                  {copiedKey === 'enhanced' ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-emerald-400" />
                      Copied
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" />
                      Copy enhanced
                    </>
                  )}
                </button>
              </div>
            </section>
          )}

          {/* Save original controls */}
          <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[#1F2B42] bg-[#0C111C] p-4">
            <div className="flex flex-wrap items-center gap-2.5">
              <button
                type="button"
                onClick={() => handleSave('published', false)}
                className="inline-flex min-h-[40px] items-center gap-2 rounded-xl border border-[#2E7BFF]/55 bg-[#2E7BFF]/14 px-4 py-2 text-xs font-semibold text-[#93C5FD] hover:bg-[#2E7BFF] hover:text-white transition-colors cursor-pointer whitespace-nowrap"
              >
                <Send className="h-3.5 w-3.5" />
                Save original to history
              </button>
              <button
                type="button"
                onClick={() => handleSave('draft', false)}
                className="inline-flex min-h-[40px] items-center gap-2 rounded-xl border border-[#2B3B5A] bg-[#111827] px-4 py-2 text-xs font-medium text-[#E2E8F0] hover:border-[#2E7BFF]/60 hover:text-white transition-colors cursor-pointer whitespace-nowrap"
              >
                <Bookmark className="h-3.5 w-3.5 text-[#60A5FA]" />
                Save draft
              </button>
            </div>

            <button
              type="button"
              onClick={() => handleCopy(content, 'original', 'Original post copied')}
              className="inline-flex min-h-[40px] items-center gap-2 rounded-xl border border-[#1F2B42] px-4 py-2 text-xs font-medium text-[#CBD5E1] hover:bg-[#111827] hover:text-white transition-colors cursor-pointer whitespace-nowrap"
            >
              {copiedKey === 'original' ? (
                <>
                  <Check className="h-3.5 w-3.5 text-emerald-400" />
                  Copied
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5" />
                  Copy original
                </>
              )}
            </button>
          </div>
        </div>

        {/* Right sticky live LinkedIn preview */}
        <aside className="xl:col-span-5 space-y-3 xl:sticky xl:top-24">
          <div className="flex items-center justify-between gap-2 text-xs">
            <span className="font-medium text-[#E2E8F0]">LinkedIn feed preview</span>
            {enhancement ? (
              <div className="flex items-center gap-1 rounded-lg border border-[#1F2B42] bg-[#0C111C] p-0.5">
                <button
                  type="button"
                  onClick={() => setPreviewSource('original')}
                  className={`rounded-md px-2.5 py-1 text-[11px] font-medium transition-colors cursor-pointer ${
                    previewSource === 'original'
                      ? 'bg-[#2E7BFF] text-white'
                      : 'text-[#94A3B8] hover:text-white'
                  }`}
                >
                  Original
                </button>
                <button
                  type="button"
                  onClick={() => setPreviewSource('enhanced')}
                  className={`rounded-md px-2.5 py-1 text-[11px] font-medium transition-colors cursor-pointer ${
                    previewSource === 'enhanced'
                      ? 'bg-[#2E7BFF] text-white'
                      : 'text-[#94A3B8] hover:text-white'
                  }`}
                >
                  AI Enhanced
                </button>
              </div>
            ) : (
              <span className="text-[#64748B]">Simulated card</span>
            )}
          </div>

          <div className="rounded-2xl border border-[#1F2B42] bg-[#0C111C] overflow-hidden">
            <div className="flex items-start gap-3 p-5 pb-3">
              <SafeImage
                src={APP_IMAGES.creatorAvatar}
                alt={user.name}
                fallbackLabel={user.name.slice(0, 2).toUpperCase()}
                className="h-11 w-11 shrink-0 rounded-full object-cover border border-[#2B3B5A]"
              />
              <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-semibold text-white">{user.name}</p>
                <p className="line-clamp-1 text-xs text-[#94A3B8]">{user.headline}</p>
                <p className="mt-0.5 text-xs text-[#64748B]">Just now · Public</p>
              </div>
            </div>

            <div className={`px-5 pb-4 ${preferences.compactPreview ? 'text-xs' : 'text-sm'}`}>
              {activePreviewText ? (
                <p className="whitespace-pre-wrap break-words leading-relaxed text-[#E2E8F0]">
                  {activePreviewText}
                </p>
              ) : (
                <p className="italic text-[#64748B]">
                  Your live LinkedIn preview updates here as you draft or enhance.
                </p>
              )}
            </div>

            {selectedImageUrl && (
              <div className="border-y border-[#1F2B42]">
                <SafeImage
                  src={selectedImageUrl}
                  alt={selectedImageTitle || 'Selected visual preview'}
                  className="aspect-video w-full object-cover"
                />
              </div>
            )}

            <div className="flex items-center justify-between border-t border-[#1F2B42] px-4 py-3 text-xs text-[#94A3B8]">
              <span className="inline-flex items-center gap-1.5">
                <ThumbsUp className="h-3.5 w-3.5" />
                Like
              </span>
              <span className="inline-flex items-center gap-1.5">
                <MessageSquare className="h-3.5 w-3.5" />
                Comment
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Repeat2 className="h-3.5 w-3.5" />
                Repost
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Send className="h-3.5 w-3.5" />
                Send
              </span>
            </div>
          </div>

          <p className="text-[11px] text-[#64748B] leading-relaxed">
            POSTLY never publishes directly to LinkedIn and never silently overwrites your original post text.
          </p>
        </aside>
      </div>
    </div>
  );
};
