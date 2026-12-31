import React, { useEffect, useMemo, useState } from 'react';
import {
  AlertTriangle,
  CheckCircle2,
  Loader2,
  PencilLine,
  ShieldAlert,
  X,
} from 'lucide-react';
import { APP_IMAGES } from '../data/sampleData';
import type {
  MediaAttachment,
  PostCategory,
  SecurityStatus,
  UserProfile,
} from '../types';
import {
  SAMPLE_LINKEDIN_ACCOUNT,
  simulateLinkedInPublish,
  type LinkedInPublishReceipt,
} from '../utils/linkedinService';
import { scanPostContent } from '../utils/securityScanner';
import { LinkedInLogo } from './LinkedInLogo';
import { SafeImage } from './SafeImage';
import { SecurityStatusLabel } from './SecurityStatusLabel';

interface FinalReviewModalProps {
  user: UserProfile;
  title: string;
  category: PostCategory;
  originalContent: string;
  enhancedContent?: string;
  mediaItems?: MediaAttachment[];
  selectedImageUrl?: string;
  selectedImageTitle?: string;
  initialSource: 'original' | 'enhanced';
  onClose: () => void;
  onPublished: (payload: {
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
  }) => void;
}

type PublishPhase = 'review' | 'publishing' | 'success';

export const FinalReviewModal: React.FC<FinalReviewModalProps> = ({
  user,
  title,
  category,
  originalContent,
  enhancedContent,
  mediaItems,
  selectedImageUrl,
  selectedImageTitle,
  initialSource,
  onClose,
  onPublished,
}) => {
  const hasEnhanced = Boolean(enhancedContent && enhancedContent.trim().length > 0);
  const [selectedSource, setSelectedSource] = useState<'original' | 'enhanced'>(
    initialSource === 'enhanced' && hasEnhanced ? 'enhanced' : 'original'
  );
  const [finalText, setFinalText] = useState<string>(
    initialSource === 'enhanced' && hasEnhanced ? enhancedContent!.trim() : originalContent.trim()
  );
  const [isEditingFinal, setIsEditingFinal] = useState(false);
  const [approved, setApproved] = useState(false);
  const [phase, setPhase] = useState<PublishPhase>('review');
  const [receipt, setReceipt] = useState<LinkedInPublishReceipt | null>(null);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape' && phase !== 'publishing') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [phase, onClose]);

  const attachedMedia: MediaAttachment[] = useMemo(() => {
    if (mediaItems && mediaItems.length > 0) return mediaItems;
    if (selectedImageUrl) {
      return [
        {
          id: 'legacy-preview',
          url: selectedImageUrl,
          title: selectedImageTitle || 'Attached visual',
          source: 'gallery',
        },
      ];
    }
    return [];
  }, [mediaItems, selectedImageUrl, selectedImageTitle]);

  const liveScan = useMemo(
    () => scanPostContent(`${title.trim()}\n\n${finalText}`),
    [title, finalText]
  );

  const handleChooseSource = (source: 'original' | 'enhanced') => {
    setSelectedSource(source);
    const nextText =
      source === 'enhanced' && enhancedContent ? enhancedContent.trim() : originalContent.trim();
    setFinalText(nextText);
    setApproved(false);
  };

  const handlePublish = async () => {
    if (!approved || !finalText.trim()) return;
    setPhase('publishing');
    const result = await simulateLinkedInPublish({
      authorName: user.name,
      content: finalText.trim(),
    });
    setReceipt(result);
    setPhase('success');
  };

  const handleFinishToHistory = () => {
    if (!receipt) return;
    onPublished({
      title:
        title.trim() ||
        finalText.trim().split('\n')[0].slice(0, 58) ||
        'LinkedIn post',
      content: finalText.trim(),
      category,
      mediaItems: attachedMedia,
      selectedImageUrl: attachedMedia[0]?.url,
      selectedImageTitle: attachedMedia[0]?.title,
      securityStatus: liveScan.status,
      findingsCount: liveScan.findings.length,
      receipt,
      aiEnhancedContent: selectedSource === 'original' ? enhancedContent : undefined,
    });
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Final Review and Publish to LinkedIn"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
      onClick={() => {
        if (phase !== 'publishing') onClose();
      }}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="animate-view-enter flex max-h-[92vh] w-full max-w-4xl flex-col overflow-hidden rounded-2xl border border-[#2B3B5A] bg-[#0C111C] shadow-2xl"
      >
        {/* Top bar */}
        <div className="flex items-center justify-between gap-4 border-b border-[#1F2B42] px-6 py-4">
          <div className="flex items-center gap-3 min-w-0">
            <LinkedInLogo size={20} />
            <div className="min-w-0">
              <h2 className="truncate font-display text-base sm:text-lg font-semibold text-white">
                {phase === 'success'
                  ? 'Published to LinkedIn (simulated)'
                  : 'Final review before publishing'}
              </h2>
              <p className="text-xs text-[#94A3B8]">
                Review original, enhanced content, and security status before approving.
              </p>
            </div>
          </div>
          {phase !== 'publishing' && (
            <button
              type="button"
              onClick={onClose}
              aria-label="Close final review"
              className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg text-[#94A3B8] hover:bg-[#172033] hover:text-white cursor-pointer"
            >
              <X className="h-5 w-5" />
            </button>
          )}
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto p-6 space-y-6">
          {phase === 'review' && (
            <>
              {/* Security scan status + Connected account strip */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="flex items-center gap-3 rounded-xl border border-[#1F2B42] bg-[#06090F] p-4">
                  <SafeImage
                    src={APP_IMAGES.creatorAvatar}
                    alt={user.name}
                    className="h-10 w-10 shrink-0 rounded-full object-cover border border-[#2B3B5A]"
                  />
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-1.5">
                      <p className="truncate text-sm font-semibold text-white">{user.name}</p>
                      <LinkedInLogo size={13} />
                    </div>
                    <p className="truncate font-mono text-[11px] text-[#64748B]">
                      {SAMPLE_LINKEDIN_ACCOUNT.profileHandle} · Simulated OAuth
                    </p>
                  </div>
                </div>

                <div
                  className={`flex items-start gap-3 rounded-xl border p-4 ${
                    liveScan.status === 'red'
                      ? 'border-rose-500/40 bg-rose-500/10'
                      : liveScan.status === 'yellow'
                        ? 'border-amber-500/40 bg-amber-500/10'
                        : 'border-emerald-500/35 bg-emerald-500/10'
                  }`}
                >
                  <div className="mt-0.5 shrink-0">
                    {liveScan.status === 'red' ? (
                      <ShieldAlert className="h-4 w-4 text-rose-400" />
                    ) : liveScan.status === 'yellow' ? (
                      <AlertTriangle className="h-4 w-4 text-amber-400" />
                    ) : (
                      <CheckCircle2 className="h-4 w-4 text-emerald-400" />
                    )}
                  </div>
                  <div className="space-y-0.5 min-w-0">
                    <SecurityStatusLabel
                      status={liveScan.status}
                      findingsCount={liveScan.findings.length}
                    />
                    <p className="text-[11px] text-[#CBD5E1]">
                      {liveScan.findings.length === 0
                        ? 'No flagged patterns in your headline or final text. Images are not scanned automatically.'
                        : `${liveScan.findings.length} flagged ${
                            liveScan.findings.length === 1 ? 'item' : 'items'
                          } detected across headline & post text — review before publishing.`}
                    </p>
                  </div>
                </div>
              </div>

              {/* Original vs Enhanced comparison */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div
                  className={`flex flex-col gap-2 rounded-xl border p-4 transition-colors ${
                    selectedSource === 'original'
                      ? 'border-[#2E7BFF] bg-[#2E7BFF]/8'
                      : 'border-[#1F2B42] bg-[#06090F]'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-semibold text-white">Original post</span>
                    <button
                      type="button"
                      onClick={() => handleChooseSource('original')}
                      className={`text-[11px] font-medium cursor-pointer ${
                        selectedSource === 'original'
                          ? 'text-[#60A5FA]'
                          : 'text-[#94A3B8] hover:text-white'
                      }`}
                    >
                      {selectedSource === 'original' ? 'Selected' : 'Use original'}
                    </button>
                  </div>
                  <p className="max-h-40 overflow-y-auto whitespace-pre-wrap break-words text-xs leading-relaxed text-[#CBD5E1]">
                    {originalContent.trim() || 'No original content provided.'}
                  </p>
                </div>

                <div
                  className={`flex flex-col gap-2 rounded-xl border p-4 transition-colors ${
                    selectedSource === 'enhanced'
                      ? 'border-[#2E7BFF] bg-[#2E7BFF]/8'
                      : 'border-[#1F2B42] bg-[#06090F]'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-semibold text-white">Enhanced post</span>
                    {hasEnhanced ? (
                      <button
                        type="button"
                        onClick={() => handleChooseSource('enhanced')}
                        className={`text-[11px] font-medium cursor-pointer ${
                          selectedSource === 'enhanced'
                            ? 'text-[#60A5FA]'
                            : 'text-[#94A3B8] hover:text-white'
                        }`}
                      >
                        {selectedSource === 'enhanced' ? 'Selected' : 'Use enhanced'}
                      </button>
                    ) : (
                      <span className="text-[11px] text-[#64748B]">Not generated</span>
                    )}
                  </div>
                  {hasEnhanced ? (
                    <p className="max-h-40 overflow-y-auto whitespace-pre-wrap break-words text-xs leading-relaxed text-[#CBD5E1]">
                      {enhancedContent}
                    </p>
                  ) : (
                    <p className="text-xs italic text-[#64748B]">
                      Run &ldquo;Enhance with AI&rdquo; in the composer if you want a separate polished comparison version.
                    </p>
                  )}
                </div>
              </div>

              {/* Final editable post area */}
              <div className="space-y-2.5 rounded-xl border border-[#1F2B42] bg-[#06090F] p-4">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-semibold text-white">
                    Final post to publish ({selectedSource === 'enhanced' ? 'from enhanced' : 'from original'})
                  </span>
                  <button
                    type="button"
                    onClick={() => setIsEditingFinal((prev) => !prev)}
                    className="inline-flex items-center gap-1.5 text-xs font-medium text-[#60A5FA] hover:text-[#93C5FD] cursor-pointer"
                  >
                    <PencilLine className="h-3.5 w-3.5" />
                    {isEditingFinal ? 'Done editing' : 'Edit final text'}
                  </button>
                </div>

                {title.trim() && (
                  <p className="text-sm font-semibold text-white border-b border-[#1F2B42] pb-2">
                    {title.trim()}
                  </p>
                )}

                {isEditingFinal ? (
                  <textarea
                    rows={7}
                    value={finalText}
                    onChange={(e) => {
                      setFinalText(e.target.value);
                      setApproved(false);
                    }}
                    className="w-full resize-y rounded-lg border border-[#2B3B5A] bg-[#0C111C] p-3 text-sm leading-relaxed text-white focus:border-[#2E7BFF] focus:outline-none"
                  />
                ) : (
                  <p className="max-h-48 overflow-y-auto whitespace-pre-wrap break-words text-sm leading-relaxed text-[#E2E8F0]">
                    {finalText}
                  </p>
                )}

                {attachedMedia.length > 0 && (
                  <div className="space-y-2 border-t border-[#1F2B42] pt-3">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                      {attachedMedia.map((media) => (
                        <div
                          key={media.id}
                          className="overflow-hidden rounded-lg border border-[#2B3B5A] bg-[#0C111C]"
                        >
                          <div className="aspect-video w-full bg-[#06090F]">
                            <SafeImage
                              src={media.url}
                              alt={media.title}
                              className="h-full w-full object-contain"
                            />
                          </div>
                          <p className="truncate px-2.5 py-1.5 text-[11px] text-[#CBD5E1]">
                            {media.title}
                          </p>
                        </div>
                      ))}
                    </div>
                    <p className="text-[11px] text-[#64748B]">
                      {attachedMedia.length} {attachedMedia.length === 1 ? 'image' : 'images'} attached · Review visuals manually (not scanned automatically).
                    </p>
                  </div>
                )}
              </div>

              {/* Explicit approval gate */}
              <label className="flex cursor-pointer items-start gap-3 rounded-xl border border-[#1F2B42] bg-[#090D16] p-4 transition-colors hover:border-[#2E7BFF]/50">
                <input
                  type="checkbox"
                  checked={approved}
                  onChange={(e) => setApproved(e.target.checked)}
                  className="mt-0.5 h-4 w-4 shrink-0 accent-[#0A66C2] cursor-pointer"
                />
                <span className="text-xs leading-relaxed text-[#E2E8F0]">
                  I have reviewed this final content and explicitly approve publishing it to LinkedIn (simulated demonstration only — nothing is posted externally).
                </span>
              </label>
            </>
          )}

          {phase === 'publishing' && (
            <div className="flex flex-col items-center justify-center py-14 text-center space-y-4">
              <div className="relative flex h-14 w-14 items-center justify-center rounded-2xl border border-[#0A66C2]/40 bg-[#0A66C2]/15">
                <LinkedInLogo size={28} />
                <Loader2 className="absolute -bottom-1.5 -right-1.5 h-5 w-5 animate-spin rounded-full bg-[#0C111C] p-0.5 text-[#60A5FA]" />
              </div>
              <div className="space-y-1">
                <h3 className="font-display text-lg font-semibold text-white">
                  Publishing to LinkedIn…
                </h3>
                <p className="text-xs text-[#94A3B8]">
                  Simulating post submission via approved LinkedIn API workflow.
                </p>
              </div>
              <div className="h-1 w-48 overflow-hidden rounded-full bg-[#151D2E]">
                <div className="animate-scan-sweep h-full w-1/3 rounded-full bg-[#0A66C2]" />
              </div>
            </div>
          )}

          {phase === 'success' && receipt && (
            <div className="animate-view-enter flex flex-col items-center justify-center py-10 text-center space-y-5">
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-emerald-500/35 bg-emerald-500/12 text-emerald-400">
                <CheckCircle2 className="h-7 w-7" />
              </div>

              <div className="max-w-md space-y-2">
                <h3 className="font-display text-xl font-semibold text-white">
                  Sample publish successful
                </h3>
                <p className="text-sm text-[#94A3B8] leading-relaxed">
                  Your approved post has been recorded in POSTLY&apos;s simulated LinkedIn publishing flow. No live LinkedIn API request was made.
                </p>
              </div>

              <div className="w-full max-w-md space-y-2 rounded-xl border border-[#1F2B42] bg-[#06090F] p-4 text-left text-xs">
                <div className="flex items-center justify-between gap-3">
                  <span className="text-[#64748B]">Simulated post ID</span>
                  <code className="font-mono text-[#60A5FA]">{receipt.simulatedPostId}</code>
                </div>
                <div className="flex items-center justify-between gap-3">
                  <span className="text-[#64748B]">Timestamp</span>
                  <span className="tabular-nums text-[#E2E8F0]">{receipt.publishedAt}</span>
                </div>
                <div className="flex items-center justify-between gap-3">
                  <span className="text-[#64748B]">Account</span>
                  <span className="text-[#E2E8F0]">{receipt.authorName}</span>
                </div>
                <div className="flex items-center justify-between gap-3">
                  <span className="text-[#64748B]">Scan status</span>
                  <SecurityStatusLabel status={liveScan.status} compact />
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-center gap-3 pt-1">
                <button
                  type="button"
                  onClick={handleFinishToHistory}
                  className="inline-flex min-h-[42px] items-center gap-2 rounded-xl bg-[#2E7BFF] px-5 py-2.5 text-sm font-semibold text-white electric-glow hover:bg-[#1D68EC] cursor-pointer whitespace-nowrap"
                >
                  Save & view in Post History
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Footer actions during review */}
        {phase === 'review' && (
          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#1F2B42] bg-[#090D16] px-6 py-4">
            <button
              type="button"
              onClick={onClose}
              className="min-h-[40px] rounded-xl border border-[#1F2B42] px-4 py-2 text-xs font-medium text-[#CBD5E1] hover:text-white cursor-pointer"
            >
              Back to editor
            </button>

            <button
              type="button"
              onClick={handlePublish}
              disabled={!approved || !finalText.trim()}
              className="inline-flex min-h-[42px] items-center gap-2 rounded-xl bg-[#0A66C2] px-5 py-2.5 text-sm font-semibold text-white shadow-[0_8px_22px_-8px_rgba(10,102,194,0.8)] transition-all hover:bg-[#0854A1] disabled:opacity-45 disabled:cursor-not-allowed cursor-pointer whitespace-nowrap"
            >
              <LinkedInLogo size={16} variant="white" />
              <span>Publish to LinkedIn</span>
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
