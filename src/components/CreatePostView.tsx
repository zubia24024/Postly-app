import React, { useEffect, useRef, useState } from 'react';
import {
  AlertTriangle,
  Bookmark,
  Check,
  CheckCircle2,
  Copy,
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
  MediaAttachment,
  PostCategory,
  PostItem,
  ScanResult,
  SecurityStatus,
  UserProfile,
  WorkspacePreferences,
} from '../types';
import { enhancePostWithAI, type EnhancementOutput } from '../utils/postEnhancer';
import { SAMPLE_RISKY_POST, scanPostContent } from '../utils/securityScanner';
import type { LinkedInPublishReceipt } from '../utils/linkedinService';
import { AddMediaSection } from './AddMediaSection';
import { FinalReviewModal } from './FinalReviewModal';
import { LinkedInLogo } from './LinkedInLogo';
import { SafeImage } from './SafeImage';
import { SecurityStatusLabel } from './SecurityStatusLabel';

export interface DraftSavePayload {
  id?: string;
  title: string;
  content: string;
  category: PostCategory;
  hasCoverImage: boolean;
  selectedImageUrl?: string;
  selectedImageTitle?: string;
  mediaItems?: MediaAttachment[];
  securityStatus: SecurityStatus;
  findingsCount: number;
  aiEnhancedContent?: string;
}

interface CreatePostViewProps {
  user: UserProfile;
  preferences: WorkspacePreferences;
  editingDraft: PostItem | null;
  onSaveDraft: (payload: DraftSavePayload) => void;
  onPublishPost: (payload: DraftSavePayload) => void;
  onOpenInspiration: (snapshot: {
    id: string;
    title: string;
    category: PostCategory;
    content: string;
    mediaItems: MediaAttachment[];
    aiEnhancedContent?: string;
  }) => void;
  onCopyText: (text: string, label?: string) => void;
  onClearEditing: () => void;
}

const CATEGORIES: PostCategory[] = ['Insight', 'Story', 'Tip', 'Carousel', 'Announcement'];
const MAX_LINKEDIN_CHARS = 3000;

interface CombinedScanState {
  status: 'red' | 'yellow' | 'green';
  headlineResult: ScanResult;
  bodyResult: ScanResult;
  totalFindings: number;
  scannedAt: string;
  disclaimer: string;
}

function buildCombinedScan(headline: string, body: string): CombinedScanState {
  const headlineResult = scanPostContent(headline);
  const bodyResult = scanPostContent(body);
  const status: 'red' | 'yellow' | 'green' =
    headlineResult.status === 'red' || bodyResult.status === 'red'
      ? 'red'
      : headlineResult.status === 'yellow' || bodyResult.status === 'yellow'
        ? 'yellow'
        : 'green';

  return {
    status,
    headlineResult,
    bodyResult,
    totalFindings: headlineResult.findings.length + bodyResult.findings.length,
    scannedAt: bodyResult.scannedAt,
    disclaimer:
      'Simulated pattern scan covering your headline and post text only. Images are not scanned automatically — always double-check text and visuals manually before publishing.',
  };
}

function deriveInitialMedia(draft: PostItem | null): MediaAttachment[] {
  if (!draft) return [];
  if (draft.mediaItems && draft.mediaItems.length > 0) return draft.mediaItems;
  if (draft.selectedImageUrl) {
    return [
      {
        id: `media-init-${draft.id || 'draft'}`,
        url: draft.selectedImageUrl,
        title: draft.selectedImageTitle || 'Attached visual',
        source: 'gallery',
      },
    ];
  }
  if (draft.hasCoverImage) {
    return [
      {
        id: `media-cover-${draft.id || 'draft'}`,
        url: APP_IMAGES.editorialCover,
        title: 'Editorial Prism Desk',
        source: 'gallery',
      },
    ];
  }
  return [];
}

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
  const headlineInputRef = useRef<HTMLInputElement | null>(null);
  const textareaRef = useRef<HTMLTextAreaElement | null>(null);

  const [title, setTitle] = useState(editingDraft?.title ?? '');
  const [category, setCategory] = useState<PostCategory>(editingDraft?.category ?? 'Insight');
  const [content, setContent] = useState(editingDraft?.content ?? '');
  const [mediaItems, setMediaItems] = useState<MediaAttachment[]>(() =>
    deriveInitialMedia(editingDraft)
  );

  const [isScanning, setIsScanning] = useState(false);
  const [scanState, setScanState] = useState<CombinedScanState | null>(null);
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
  const [reviewModalOpen, setReviewModalOpen] = useState(false);
  const [reviewInitialSource, setReviewInitialSource] = useState<'original' | 'enhanced'>('original');
  const [headlineError, setHeadlineError] = useState('');
  const [error, setError] = useState('');
  const [copiedKey, setCopiedKey] = useState<'original' | 'enhanced' | null>(null);

  useEffect(() => {
    if (editingDraft) {
      setTitle(editingDraft.title);
      setCategory(editingDraft.category);
      setContent(editingDraft.content);
      setMediaItems(deriveInitialMedia(editingDraft));
      setScanState(null);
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
      setHeadlineError('');
      setError('');
    }
  }, [editingDraft]);

  const charCount = content.length;
  const wordCount = content.trim() ? content.trim().split(/\s+/).length : 0;
  const isOverLimit = charCount > MAX_LINKEDIN_CHARS;
  const isNearLimit = preferences.showCharWarning && charCount > 2600 && !isOverLimit;

  const validateHeadline = (): boolean => {
    if (!title.trim()) {
      setHeadlineError('Post Headline / Title is required before continuing.');
      headlineInputRef.current?.focus();
      headlineInputRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' });
      return false;
    }
    setHeadlineError('');
    return true;
  };

  const handleScanPost = () => {
    if (!validateHeadline()) return;
    if (!content.trim()) {
      setError('Write or paste your LinkedIn post before scanning.');
      return;
    }
    setError('');
    setIsScanning(true);
    window.setTimeout(() => {
      setScanState(buildCombinedScan(title, content));
      setIsScanning(false);
    }, 520);
  };

  const handleLoadSampleRisky = () => {
    setTitle('Project Apollo sprint update');
    setCategory('Announcement');
    setContent(SAMPLE_RISKY_POST);
    setScanState(null);
    setEnhancement(null);
    setManualEditActive(false);
    setPreviewSource('original');
    setHeadlineError('');
    setError('');
  };

  const handleEnhanceWithAI = () => {
    if (!validateHeadline()) return;
    if (!content.trim()) {
      setError('Write something first before enhancing.');
      return;
    }
    const activeScan = scanState ?? buildCombinedScan(title, content);
    if (!scanState) setScanState(activeScan);

    setIsEnhancing(true);
    window.setTimeout(() => {
      const output = enhancePostWithAI(content, activeScan.bodyResult);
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

  const handleRemoveFindingFromField = (field: 'headline' | 'body', findingId: string) => {
    if (!scanState) return;
    const sourceResult = field === 'headline' ? scanState.headlineResult : scanState.bodyResult;
    const target = sourceResult.findings.find((f) => f.id === findingId);
    if (!target) return;

    const currentText = field === 'headline' ? title : content;
    const replacement = target.severity === 'high' ? '[removed]' : target.redactedPlaceholder;
    const updated =
      currentText.slice(0, target.start) + replacement + currentText.slice(target.end);

    if (field === 'headline') {
      setTitle(updated);
      setScanState(buildCombinedScan(updated, content));
    } else {
      setContent(updated);
      setScanState(buildCombinedScan(title, updated));
    }
  };

  const handleSave = (targetStatus: 'draft' | 'published', useEnhancedVersion = false) => {
    if (!validateHeadline()) return;

    const textToSave =
      useEnhancedVersion && enhancement ? enhancement.enhancedContent : content;

    if (!textToSave.trim()) {
      setError('Write something in the editor before saving.');
      return;
    }
    if (textToSave.length > MAX_LINKEDIN_CHARS) {
      setError(`LinkedIn posts must stay under ${MAX_LINKEDIN_CHARS.toLocaleString()} characters.`);
      return;
    }

    const resultForSave = scanPostContent(`${title.trim()}\n\n${textToSave}`);
    const payload: DraftSavePayload = {
      id:
        !useEnhancedVersion && editingDraft?.status === 'draft' && editingDraft.id
          ? editingDraft.id
          : undefined,
      title: useEnhancedVersion ? `${title.trim()} (AI Enhanced)` : title.trim(),
      content: textToSave.trim(),
      category,
      hasCoverImage: mediaItems.length > 0,
      selectedImageUrl: mediaItems[0]?.url,
      selectedImageTitle: mediaItems[0]?.title,
      mediaItems,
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

  const handleOpenFinalReview = (source: 'original' | 'enhanced') => {
    if (!validateHeadline()) return;
    if (!content.trim()) {
      setError('Write something in the editor before opening final review.');
      return;
    }
    setError('');
    setReviewInitialSource(source);
    setReviewModalOpen(true);
  };

  const handleReset = () => {
    setTitle('');
    setCategory('Insight');
    setContent('');
    setMediaItems([]);
    setScanState(null);
    setEnhancement(null);
    setManualEditActive(false);
    setPreviewSource('original');
    setHeadlineError('');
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

  const handleBrowseGallery = () => {
    onOpenInspiration({
      id: editingDraft?.status === 'draft' && editingDraft.id ? editingDraft.id : '',
      title,
      category,
      content,
      mediaItems,
      aiEnhancedContent: enhancement?.enhancedContent,
    });
  };

  const activePreviewText =
    previewSource === 'enhanced' && enhancement
      ? enhancement.enhancedContent.trim()
      : content.trim();

  const statusMeta =
    scanState?.status === 'red'
      ? {
          container: 'border-rose-500/40 bg-rose-500/8',
          icon: <ShieldAlert className="h-5 w-5 shrink-0 text-rose-400" />,
          heading: 'Red · Potentially confidential information detected',
          headingColor: 'text-rose-300',
        }
      : scanState?.status === 'yellow'
        ? {
            container: 'border-amber-500/40 bg-amber-500/8',
            icon: <AlertTriangle className="h-5 w-5 shrink-0 text-amber-400" />,
            heading: 'Yellow · Content needs further review',
            headingColor: 'text-amber-300',
          }
        : {
            container: 'border-emerald-500/35 bg-emerald-500/8',
            icon: <CheckCircle2 className="h-5 w-5 shrink-0 text-emerald-400" />,
            heading: 'Green · No issues detected in headline or post text',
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
            Add a required headline, write your post, attach visuals, and scan text for sensitive details before sharing.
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
                status={scanState ? scanState.status : editingDraft?.securityStatus ?? 'unscanned'}
                findingsCount={scanState?.totalFindings ?? editingDraft?.findingsCount}
                compact
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-12 gap-3.5">
              <div className="sm:col-span-8 space-y-1">
                <label htmlFor="post-title" className="block text-xs font-medium text-[#CBD5E1]">
                  Post Headline / Title <span className="text-rose-400">*</span>
                </label>
                <input
                  ref={headlineInputRef}
                  id="post-title"
                  type="text"
                  required
                  aria-required="true"
                  aria-invalid={Boolean(headlineError)}
                  value={title}
                  onChange={(e) => {
                    setTitle(e.target.value);
                    if (headlineError && e.target.value.trim()) setHeadlineError('');
                    if (scanState && !manualEditActive) {
                      setScanState(null);
                    } else if (scanState && manualEditActive) {
                      setScanState(buildCombinedScan(e.target.value, content));
                    }
                  }}
                  placeholder="e.g. Key lessons from our latest product launch"
                  className={`h-10 w-full rounded-xl border bg-[#06090F] px-3.5 text-sm text-white placeholder-[#64748B] focus:outline-none focus:ring-2 ${
                    headlineError
                      ? 'border-rose-500/70 focus:border-rose-400 focus:ring-rose-500/20'
                      : 'border-[#1F2B42] focus:border-[#2E7BFF] focus:ring-[#2E7BFF]/20'
                  }`}
                />
                {headlineError && (
                  <p role="alert" className="text-[11px] font-medium text-rose-300">
                    {headlineError}
                  </p>
                )}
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
                  if (scanState && !manualEditActive) {
                    setScanState(null);
                  } else if (scanState && manualEditActive) {
                    setScanState(buildCombinedScan(title, e.target.value));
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

            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#1F2B42] pt-3.5">
              <p className="text-[11px] text-[#64748B]">
                Scans both your headline and post text.
              </p>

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
                  Checking headline and post content for credentials, API keys, emails, and confidential wording…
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

          {/* Complete Add Media section directly below editor */}
          <AddMediaSection
            mediaItems={mediaItems}
            onChangeMedia={setMediaItems}
            onOpenGallery={handleBrowseGallery}
          />

          {/* Confidential detection results panel */}
          {scanState && !isScanning && (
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
                      {scanState.totalFindings === 0
                        ? 'No obvious credentials, tokens, emails, or flagged terms matched in your headline or post body.'
                        : `${scanState.totalFindings} ${
                            scanState.totalFindings === 1 ? 'item' : 'items'
                          } flagged across headline and post text at ${scanState.scannedAt}.`}
                    </p>
                  </div>
                </div>
              </div>

              {/* Highlighted headline if flagged */}
              {scanState.headlineResult.findings.length > 0 && (
                <div className="space-y-2">
                  <span className="text-xs font-medium text-[#E2E8F0]">
                    Highlighted headline
                  </span>
                  <div className="whitespace-pre-wrap break-words rounded-xl border border-[#1F2B42] bg-[#06090F] p-3.5 text-sm font-medium text-[#E2E8F0]">
                    {renderHighlightedText(title, scanState.headlineResult)}
                  </div>
                </div>
              )}

              {/* Highlighted body text */}
              {scanState.bodyResult.findings.length > 0 && (
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-xs text-[#94A3B8]">
                    <span className="font-medium text-[#E2E8F0]">Highlighted post text</span>
                    <span>Red = confidential · Yellow = review</span>
                  </div>
                  <div className="max-h-60 overflow-y-auto whitespace-pre-wrap break-words rounded-xl border border-[#1F2B42] bg-[#06090F] p-4 text-sm leading-relaxed text-[#E2E8F0]">
                    {renderHighlightedText(content, scanState.bodyResult)}
                  </div>
                </div>
              )}

              {/* Individual finding details (headline + body) */}
              {scanState.totalFindings > 0 && (
                <div className="divide-y divide-[#1F2B42] rounded-xl border border-[#1F2B42] bg-[#06090F]/80 overflow-hidden">
                  {scanState.headlineResult.findings.map((finding) => (
                    <div
                      key={`hl-${finding.id}`}
                      className="flex flex-col sm:flex-row sm:items-start justify-between gap-3 p-4"
                    >
                      <div className="min-w-0 flex-1 space-y-1">
                        <div className="flex flex-wrap items-center gap-2 text-xs">
                          <span className="text-[10px] font-semibold uppercase tracking-wide text-[#60A5FA]">
                            Headline
                          </span>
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
                        onClick={() => handleRemoveFindingFromField('headline', finding.id)}
                        className="inline-flex min-h-[32px] shrink-0 items-center gap-1 rounded-lg border border-[#1F2B42] bg-[#0C111C] px-2.5 py-1 text-[11px] font-medium text-[#CBD5E1] hover:border-rose-500/45 hover:text-rose-200 transition-colors cursor-pointer whitespace-nowrap"
                      >
                        <Trash2 className="h-3 w-3" />
                        Replace flagged
                      </button>
                    </div>
                  ))}
                  {scanState.bodyResult.findings.map((finding) => (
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
                        onClick={() => handleRemoveFindingFromField('body', finding.id)}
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
                {scanState.disclaimer}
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
                  onClick={() => handleOpenFinalReview('enhanced')}
                  className="inline-flex min-h-[38px] items-center gap-2 rounded-xl bg-[#0A66C2] px-4 py-2 text-xs font-semibold text-white hover:bg-[#0854A1] transition-colors cursor-pointer whitespace-nowrap"
                >
                  <LinkedInLogo size={14} variant="white" />
                  Review &amp; Publish to LinkedIn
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

          {/* Save & Publish controls */}
          <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[#1F2B42] bg-[#0C111C] p-4">
            <div className="flex flex-wrap items-center gap-2.5">
              <button
                type="button"
                onClick={() => handleOpenFinalReview(enhancement ? 'enhanced' : 'original')}
                className="inline-flex min-h-[40px] items-center gap-2 rounded-xl bg-[#0A66C2] px-4 py-2 text-xs font-semibold text-white shadow-[0_6px_18px_-6px_rgba(10,102,194,0.8)] hover:bg-[#0854A1] transition-colors cursor-pointer whitespace-nowrap"
              >
                <LinkedInLogo size={14} variant="white" />
                Publish to LinkedIn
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
            <span className="font-medium text-[#E2E8F0]">Live post preview</span>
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
              <span className="text-[#64748B]">Simulated LinkedIn card</span>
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

            <div className={`space-y-2 px-5 pb-4 ${preferences.compactPreview ? 'text-xs' : 'text-sm'}`}>
              {title.trim() ? (
                <h3 className="font-semibold leading-snug text-white">
                  {title.trim()}
                </h3>
              ) : (
                <p className="text-xs italic text-[#64748B]">
                  Post headline will appear here…
                </p>
              )}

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

            {/* Attached media preview preserving aspect ratios without distortion */}
            {mediaItems.length === 1 && (
              <div className="border-y border-[#1F2B42] bg-[#06090F]">
                <SafeImage
                  src={mediaItems[0].url}
                  alt={mediaItems[0].title}
                  className="max-h-72 w-full object-contain"
                />
              </div>
            )}

            {mediaItems.length > 1 && (
              <div className="grid grid-cols-2 gap-0.5 border-y border-[#1F2B42] bg-[#1F2B42]">
                {mediaItems.slice(0, 4).map((media, idx) => (
                  <div
                    key={media.id}
                    className={`relative aspect-video bg-[#06090F] overflow-hidden ${
                      mediaItems.length === 3 && idx === 0 ? 'col-span-2' : ''
                    }`}
                  >
                    <SafeImage
                      src={media.url}
                      alt={media.title}
                      className="h-full w-full object-contain"
                    />
                    {idx === 3 && mediaItems.length > 4 && (
                      <div className="absolute inset-0 flex items-center justify-center bg-black/65 text-base font-semibold text-white">
                        +{mediaItems.length - 4}
                      </div>
                    )}
                  </div>
                ))}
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
            POSTLY scans your headline and post text only (not images) and never publishes to LinkedIn without your explicit final approval.
          </p>
        </aside>
      </div>

      {reviewModalOpen && (
        <FinalReviewModal
          user={user}
          title={title}
          category={category}
          originalContent={content}
          enhancedContent={enhancement?.enhancedContent}
          mediaItems={mediaItems}
          selectedImageUrl={mediaItems[0]?.url}
          selectedImageTitle={mediaItems[0]?.title}
          initialSource={reviewInitialSource}
          onClose={() => setReviewModalOpen(false)}
          onPublished={(payload: {
            title: string;
            content: string;
            category: PostCategory;
            mediaItems?: MediaAttachment[];
            selectedImageUrl?: string;
            selectedImageTitle?: string;
            securityStatus: SecurityStatus;
            findingsCount: number;
            receipt: LinkedInPublishReceipt;
            aiEnhancedContent?: string;
          }) => {
            setReviewModalOpen(false);
            onPublishPost({
              id:
                editingDraft?.status === 'draft' && editingDraft.id
                  ? editingDraft.id
                  : undefined,
              title: payload.title,
              content: payload.content,
              category: payload.category,
              hasCoverImage: Boolean(payload.mediaItems?.length || payload.selectedImageUrl),
              selectedImageUrl: payload.selectedImageUrl,
              selectedImageTitle: payload.selectedImageTitle,
              mediaItems: payload.mediaItems,
              securityStatus: payload.securityStatus,
              findingsCount: payload.findingsCount,
              aiEnhancedContent: payload.aiEnhancedContent,
            });
          }}
        />
      )}
    </div>
  );
};
