import React, { useEffect, useRef, useState } from 'react';
import {
  AlertCircle,
  Check,
  Eye,
  Globe,
  Images,
  Info,
  Link2,
  Loader2,
  RefreshCw,
  Search,
  Trash2,
  Upload,
  X,
} from 'lucide-react';
import { APP_IMAGES } from '../data/sampleData';
import type { MediaAttachment } from '../types';
import { SafeImage } from './SafeImage';

interface AddMediaSectionProps {
  mediaItems: MediaAttachment[];
  onChangeMedia: (next: MediaAttachment[]) => void;
  onOpenGallery: () => void;
}

type MediaTabId = 'device' | 'gallery' | 'online' | 'url';

const ALLOWED_MIME_TYPES = new Set(['image/jpeg', 'image/png', 'image/webp']);
const ALLOWED_FILE_EXT_RE = /\.(jpe?g|png|webp)$/i;
const DIRECT_IMAGE_URL_EXT_RE = /\.(jpe?g|png|webp|gif|avif|svg)(\?.*)?$/i;
const MAX_FILE_BYTES = 5 * 1024 * 1024; // 5 MB client-side guard

interface DemoSearchAsset {
  id: string;
  title: string;
  keywords: string[];
  url: string;
  sourceLabel: string;
  licenseNote: string;
}

const DEMO_SEARCH_ASSETS: DemoSearchAsset[] = [
  {
    id: 'demo-search-1',
    title: 'Editorial Prism Workspace',
    keywords: ['desk', 'workspace', 'minimal', 'writing', 'office', 'productivity', 'blue'],
    url: APP_IMAGES.editorialCover,
    sourceLabel: 'POSTLY Sample Asset (Offline Demo)',
    licenseNote: 'Demo preview only · Not fetched from a live web provider',
  },
  {
    id: 'demo-search-2',
    title: 'Keynote Stage & Atrium',
    keywords: ['stage', 'announcement', 'event', 'speaking', 'conference', 'launch', 'corporate'],
    url: APP_IMAGES.galleryAnnouncement,
    sourceLabel: 'POSTLY Sample Asset (Offline Demo)',
    licenseNote: 'Demo preview only · Not fetched from a live web provider',
  },
  {
    id: 'demo-search-3',
    title: 'Collaborative Studio Session',
    keywords: ['team', 'meeting', 'collaboration', 'design', 'work', 'people', 'studio'],
    url: APP_IMAGES.galleryExperience,
    sourceLabel: 'POSTLY Sample Asset (Offline Demo)',
    licenseNote: 'Demo preview only · Not fetched from a live web provider',
  },
  {
    id: 'demo-search-4',
    title: 'Twilight Skyline Architecture',
    keywords: ['city', 'skyline', 'business', 'growth', 'architecture', 'leadership', 'office'],
    url: APP_IMAGES.galleryBusiness,
    sourceLabel: 'POSTLY Sample Asset (Offline Demo)',
    licenseNote: 'Demo preview only · Not fetched from a live web provider',
  },
  {
    id: 'demo-search-5',
    title: 'Optical Precision Macro',
    keywords: ['tech', 'technology', 'innovation', 'engineering', 'ai', 'glass', 'abstract'],
    url: APP_IMAGES.galleryTechnology,
    sourceLabel: 'POSTLY Sample Asset (Offline Demo)',
    licenseNote: 'Demo preview only · Not fetched from a live web provider',
  },
  {
    id: 'demo-search-6',
    title: 'Focused Career Journal',
    keywords: ['career', 'journal', 'notebook', 'learning', 'desk', 'study', 'growth'],
    url: APP_IMAGES.galleryCareer,
    sourceLabel: 'POSTLY Sample Asset (Offline Demo)',
    licenseNote: 'Demo preview only · Not fetched from a live web provider',
  },
];

function validateImageUrlSyntax(raw: string): { ok: true; normalized: string } | { ok: false; message: string } {
  const trimmed = raw.trim();
  if (!trimmed) {
    return { ok: false, message: 'Paste a direct image URL (for example, ending in .jpg, .png, or .webp).' };
  }

  let parsed: URL;
  try {
    parsed = new URL(trimmed);
  } catch {
    return { ok: false, message: 'That does not look like a valid URL. Include https:// at the start.' };
  }

  if (parsed.protocol !== 'https:' && parsed.protocol !== 'http:') {
    return { ok: false, message: 'Only http:// and https:// direct image URLs are allowed.' };
  }

  if (!DIRECT_IMAGE_URL_EXT_RE.test(parsed.pathname + parsed.search)) {
    return {
      ok: false,
      message:
        'This appears to be a webpage link rather than a direct image file. Paste a URL ending in .jpg, .jpeg, .png, .webp, .gif, .avif, or .svg.',
    };
  }

  return { ok: true, normalized: parsed.toString() };
}

function probeImageLoads(url: string): Promise<boolean> {
  return new Promise((resolve) => {
    const img = new Image();
    img.referrerPolicy = 'no-referrer';
    let settled = false;

    const finish = (ok: boolean) => {
      if (settled) return;
      settled = true;
      window.clearTimeout(timeoutId);
      resolve(ok);
    };

    const timeoutId = window.setTimeout(() => finish(false), 7000);
    img.onload = () => finish(img.naturalWidth > 0);
    img.onerror = () => finish(false);
    img.src = url;
  });
}

function readFileAsDataUrl(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        resolve(reader.result);
      } else {
        reject(new Error('Could not read image file.'));
      }
    };
    reader.onerror = () => reject(new Error('Could not read image file.'));
    reader.readAsDataURL(file);
  });
}

function formatSourceLabel(source: MediaAttachment['source']): string {
  switch (source) {
    case 'device':
      return 'Device upload';
    case 'gallery':
      return 'POSTLY Gallery';
    case 'online-demo':
      return 'Demo search asset';
    case 'url':
      return 'Image URL';
  }
}

export const AddMediaSection: React.FC<AddMediaSectionProps> = ({
  mediaItems,
  onChangeMedia,
  onOpenGallery,
}) => {
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const replaceInputRef = useRef<HTMLInputElement | null>(null);
  const [replaceTargetId, setReplaceTargetId] = useState<string | null>(null);

  const [activeTab, setActiveTab] = useState<MediaTabId>('device');
  const [uploadError, setUploadError] = useState('');

  // Online image search (clearly labelled prototype/demo state)
  const [onlineQuery, setOnlineQuery] = useState('');
  const [hasSearchedOnline, setHasSearchedOnline] = useState(false);
  const [onlinePreviewAsset, setOnlinePreviewAsset] = useState<DemoSearchAsset | null>(null);

  // Direct Image URL state
  const [urlInput, setUrlInput] = useState('');
  const [urlStatus, setUrlStatus] = useState<'idle' | 'checking' | 'ready' | 'error'>('idle');
  const [urlError, setUrlError] = useState('');
  const [verifiedUrl, setVerifiedUrl] = useState<string | null>(null);

  useEffect(() => {
    if (!onlinePreviewAsset) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOnlinePreviewAsset(null);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onlinePreviewAsset]);

  const handleFilesSelected = async (fileList: FileList | null, replacingId: string | null = null) => {
    if (!fileList || fileList.length === 0) return;
    setUploadError('');

    const added: MediaAttachment[] = [];
    const errors: string[] = [];

    for (const file of Array.from(fileList)) {
      const validType =
        ALLOWED_MIME_TYPES.has(file.type) || ALLOWED_FILE_EXT_RE.test(file.name);
      if (!validType) {
        errors.push(`"${file.name}" is unsupported. Use JPG, JPEG, PNG, or WEBP.`);
        continue;
      }
      if (file.size > MAX_FILE_BYTES) {
        errors.push(`"${file.name}" exceeds the 5 MB prototype limit.`);
        continue;
      }

      try {
        const dataUrl = await readFileAsDataUrl(file);
        added.push({
          id: replacingId ?? `media-dev-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
          url: dataUrl,
          title: file.name.replace(/\.[^/.]+$/, '') || 'Uploaded image',
          source: 'device',
          fileType: file.type || file.name.split('.').pop()?.toUpperCase(),
        });
      } catch {
        errors.push(`Could not load "${file.name}". Please try another image.`);
      }
    }

    if (added.length > 0) {
      if (replacingId) {
        onChangeMedia(
          mediaItems.map((item) => (item.id === replacingId ? added[0] : item))
        );
      } else {
        onChangeMedia([...mediaItems, ...added]);
      }
    }

    if (errors.length > 0) {
      setUploadError(errors.join(' '));
    }
  };

  const handleRemove = (id: string) => {
    onChangeMedia(mediaItems.filter((item) => item.id !== id));
  };

  const handleTriggerReplace = (id: string) => {
    setReplaceTargetId(id);
    replaceInputRef.current?.click();
  };

  const handleCheckUrl = async () => {
    setUrlError('');
    setVerifiedUrl(null);

    const check = validateImageUrlSyntax(urlInput);
    if (!check.ok) {
      setUrlStatus('error');
      setUrlError(check.message);
      return;
    }

    setUrlStatus('checking');
    const loads = await probeImageLoads(check.normalized);
    if (!loads) {
      setUrlStatus('error');
      setUrlError(
        'Could not load an image from that URL. Verify the link is public, direct, and accessible in your browser.'
      );
      return;
    }

    setVerifiedUrl(check.normalized);
    setUrlStatus('ready');
  };

  const handleAttachVerifiedUrl = () => {
    if (!verifiedUrl) return;
    if (mediaItems.some((item) => item.url === verifiedUrl)) {
      setUrlError('This image URL is already attached to your post.');
      return;
    }

    const fileName =
      verifiedUrl.split('/').pop()?.split('?')[0]?.replace(/\.[^/.]+$/, '') ||
      'Linked image';

    onChangeMedia([
      ...mediaItems,
      {
        id: `media-url-${Date.now()}`,
        url: verifiedUrl,
        title: fileName.slice(0, 48),
        source: 'url',
        attribution: new URL(verifiedUrl).hostname,
        licenseNote: 'Verify usage & copyright permissions for external images.',
      },
    ]);
    setUrlInput('');
    setVerifiedUrl(null);
    setUrlStatus('idle');
    setUrlError('');
  };

  const handleAttachDemoAsset = (asset: DemoSearchAsset) => {
    if (mediaItems.some((item) => item.url === asset.url)) return;
    onChangeMedia([
      ...mediaItems,
      {
        id: `media-demo-${asset.id}-${Date.now()}`,
        url: asset.url,
        title: asset.title,
        source: 'online-demo',
        attribution: asset.sourceLabel,
        licenseNote: asset.licenseNote,
      },
    ]);
  };

  const filteredDemoResults = DEMO_SEARCH_ASSETS.filter((asset) => {
    const q = onlineQuery.trim().toLowerCase();
    if (!q) return true;
    return (
      asset.title.toLowerCase().includes(q) ||
      asset.keywords.some((kw) => kw.includes(q))
    );
  });

  const TABS: Array<{ id: MediaTabId; label: string; icon: React.ReactNode }> = [
    { id: 'device', label: 'Upload from Device', icon: <Upload className="h-3.5 w-3.5" /> },
    { id: 'gallery', label: 'POSTLY Gallery', icon: <Images className="h-3.5 w-3.5" /> },
    { id: 'online', label: 'Search Online', icon: <Search className="h-3.5 w-3.5" /> },
    { id: 'url', label: 'Add Image URL', icon: <Link2 className="h-3.5 w-3.5" /> },
  ];

  return (
    <section
      aria-label="Add Media"
      className="space-y-4 rounded-2xl border border-[#1F2B42] bg-[#0C111C] p-5 sm:p-6"
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="space-y-0.5">
          <h2 className="text-sm font-semibold text-white">Add Media</h2>
          <p className="text-xs text-[#94A3B8]">
            Attach one or more images from your device, gallery, demo search, or a direct URL.
          </p>
        </div>
        {mediaItems.length > 0 && (
          <span className="text-xs font-medium text-[#60A5FA] tabular-nums">
            {mediaItems.length} {mediaItems.length === 1 ? 'image attached' : 'images attached'}
          </span>
        )}
      </div>

      {/* Four compact option tabs */}
      <div
        role="tablist"
        aria-label="Media source options"
        className="grid grid-cols-2 sm:grid-cols-4 gap-2"
      >
        {TABS.map((tab) => {
          const active = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => {
                setActiveTab(tab.id);
                setUploadError('');
              }}
              className={`flex min-h-[42px] items-center justify-center gap-1.5 rounded-xl border px-3 py-2 text-xs font-medium transition-colors cursor-pointer whitespace-nowrap ${
                active
                  ? 'border-[#2E7BFF] bg-[#2E7BFF]/14 text-white'
                  : 'border-[#1F2B42] bg-[#06090F] text-[#94A3B8] hover:border-[#2B3B5A] hover:text-white'
              }`}
            >
              <span className={active ? 'text-[#60A5FA]' : 'text-[#64748B]'}>{tab.icon}</span>
              <span className="truncate">{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* Hidden file inputs */}
      <input
        ref={fileInputRef}
        type="file"
        accept=".jpg,.jpeg,.png,.webp,image/jpeg,image/png,image/webp"
        multiple
        onChange={(e) => {
          void handleFilesSelected(e.target.files, null);
          e.target.value = '';
        }}
        className="hidden"
      />
      <input
        ref={replaceInputRef}
        type="file"
        accept=".jpg,.jpeg,.png,.webp,image/jpeg,image/png,image/webp"
        onChange={(e) => {
          if (replaceTargetId) {
            void handleFilesSelected(e.target.files, replaceTargetId);
          }
          setReplaceTargetId(null);
          e.target.value = '';
        }}
        className="hidden"
      />

      {/* A. Upload from Device */}
      {activeTab === 'device' && (
        <div className="space-y-3 rounded-xl border border-dashed border-[#2B3B5A] bg-[#06090F] p-5 text-center">
          <div className="mx-auto flex h-10 w-10 items-center justify-center rounded-xl border border-[#2E7BFF]/35 bg-[#2E7BFF]/12 text-[#60A5FA]">
            <Upload className="h-5 w-5" />
          </div>
          <div className="space-y-1">
            <p className="text-sm font-medium text-white">Select images from your device</p>
            <p className="text-xs text-[#64748B]">
              Supports JPG, JPEG, PNG, and WEBP (up to 5 MB each). Multiple images supported.
            </p>
          </div>
          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg bg-[#2E7BFF] px-4 py-2 text-xs font-semibold text-white hover:bg-[#1D68EC] transition-colors cursor-pointer"
          >
            <Upload className="h-3.5 w-3.5" />
            Choose Image Files
          </button>
          {uploadError && (
            <p role="alert" className="text-xs text-rose-300">
              {uploadError}
            </p>
          )}
        </div>
      )}

      {/* B. Choose from POSTLY Gallery */}
      {activeTab === 'gallery' && (
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 rounded-xl border border-[#1F2B42] bg-[#06090F] p-5">
          <div className="flex items-start gap-3">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#2E7BFF]/35 bg-[#2E7BFF]/12 text-[#60A5FA]">
              <Images className="h-5 w-5" />
            </div>
            <div className="space-y-1">
              <p className="text-sm font-medium text-white">Open Images &amp; Inspiration</p>
              <p className="text-xs text-[#94A3B8]">
                Browse Sky Blue &amp; White, light, dark, pastel, gradient, and corporate designs, then click Select Design to attach it here.
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onOpenGallery}
            className="inline-flex min-h-[38px] shrink-0 items-center justify-center gap-1.5 rounded-lg bg-[#2E7BFF] px-4 py-2 text-xs font-semibold text-white hover:bg-[#1D68EC] transition-colors cursor-pointer whitespace-nowrap"
          >
            <Images className="h-3.5 w-3.5" />
            Browse Gallery
          </button>
        </div>
      )}

      {/* C. Search Images Online (explicit prototype/demo notice) */}
      {activeTab === 'online' && (
        <div className="space-y-3 rounded-xl border border-[#1F2B42] bg-[#06090F] p-4 sm:p-5">
          <div className="flex items-start gap-2.5 rounded-lg border border-amber-500/30 bg-amber-500/8 px-3.5 py-2.5 text-[11px] leading-relaxed text-amber-200">
            <Info className="mt-0.5 h-3.5 w-3.5 shrink-0 text-amber-400" />
            <span>
              <strong>Prototype / Demo Mode:</strong> No live external image-search API is configured. Results below are local sample previews demonstrating source &amp; licensing attribution. Always verify reuse permissions before publishing external online images.
            </span>
          </div>

          <div className="flex gap-2">
            <div className="relative flex-1">
              <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#64748B]" />
              <input
                type="text"
                value={onlineQuery}
                onChange={(e) => setOnlineQuery(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') {
                    e.preventDefault();
                    setHasSearchedOnline(true);
                  }
                }}
                placeholder="Try: desk, team, announcement, tech, career…"
                className="h-10 w-full rounded-xl border border-[#1F2B42] bg-[#0C111C] pl-9 pr-3 text-xs sm:text-sm text-white placeholder-[#64748B] focus:border-[#2E7BFF] focus:outline-none"
              />
            </div>
            <button
              type="button"
              onClick={() => setHasSearchedOnline(true)}
              className="inline-flex h-10 items-center gap-1.5 rounded-xl bg-[#2E7BFF] px-4 text-xs font-semibold text-white hover:bg-[#1D68EC] transition-colors cursor-pointer whitespace-nowrap"
            >
              Search
            </button>
          </div>

          <div className="space-y-2">
            <p className="text-[11px] text-[#64748B]">
              {hasSearchedOnline
                ? `Showing ${filteredDemoResults.length} sample demo ${filteredDemoResults.length === 1 ? 'result' : 'results'}`
                : 'Sample preview library (local demo results only)'}
            </p>
            {filteredDemoResults.length === 0 ? (
              <p className="rounded-lg border border-[#1F2B42] bg-[#0C111C] p-4 text-center text-xs text-[#94A3B8]">
                No sample demo matches for &ldquo;{onlineQuery}&rdquo;. Try desk, team, tech, or business.
              </p>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                {filteredDemoResults.map((asset) => {
                  const alreadyAdded = mediaItems.some((item) => item.url === asset.url);
                  return (
                    <div
                      key={asset.id}
                      className="overflow-hidden rounded-xl border border-[#1F2B42] bg-[#0C111C] flex flex-col"
                    >
                      <button
                        type="button"
                        onClick={() => setOnlinePreviewAsset(asset)}
                        className="aspect-video w-full overflow-hidden bg-[#06090F] cursor-pointer"
                      >
                        <SafeImage
                          src={asset.url}
                          alt={asset.title}
                          className="h-full w-full object-cover"
                        />
                      </button>
                      <div className="flex flex-1 flex-col justify-between gap-2 p-3">
                        <div className="space-y-0.5">
                          <p className="truncate text-xs font-semibold text-white">{asset.title}</p>
                          <p className="text-[10px] text-[#60A5FA]">{asset.sourceLabel}</p>
                          <p className="text-[10px] leading-snug text-[#64748B]">{asset.licenseNote}</p>
                        </div>
                        <div className="flex items-center gap-1.5">
                          <button
                            type="button"
                            disabled={alreadyAdded}
                            onClick={() => handleAttachDemoAsset(asset)}
                            className="inline-flex min-h-[30px] flex-1 items-center justify-center gap-1 rounded-lg bg-[#2E7BFF] px-2.5 text-[11px] font-semibold text-white hover:bg-[#1D68EC] disabled:opacity-50 cursor-pointer disabled:cursor-default"
                          >
                            {alreadyAdded ? (
                              <>
                                <Check className="h-3 w-3" /> Attached
                              </>
                            ) : (
                              'Select'
                            )}
                          </button>
                          <button
                            type="button"
                            onClick={() => setOnlinePreviewAsset(asset)}
                            aria-label={`Preview ${asset.title}`}
                            className="flex h-[30px] w-[30px] items-center justify-center rounded-lg border border-[#1F2B42] text-[#CBD5E1] hover:border-[#2B3B5A] hover:text-white cursor-pointer"
                          >
                            <Eye className="h-3.5 w-3.5" />
                          </button>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      )}

      {/* D. Add Image URL */}
      {activeTab === 'url' && (
        <div className="space-y-3 rounded-xl border border-[#1F2B42] bg-[#06090F] p-4 sm:p-5">
          <div className="flex items-start gap-2 text-xs text-[#94A3B8]">
            <Globe className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#60A5FA]" />
            <span>
              Paste a direct image link ending in <code className="font-mono text-[#CBD5E1]">.jpg</code>, <code className="font-mono text-[#CBD5E1]">.png</code>, <code className="font-mono text-[#CBD5E1]">.webp</code>, <code className="font-mono text-[#CBD5E1]">.gif</code>, or <code className="font-mono text-[#CBD5E1]">.avif</code>. Ordinary webpage URLs are rejected.
            </span>
          </div>

          <div className="flex flex-col sm:flex-row gap-2">
            <input
              type="url"
              value={urlInput}
              onChange={(e) => {
                setUrlInput(e.target.value);
                if (urlStatus !== 'idle') {
                  setUrlStatus('idle');
                  setUrlError('');
                  setVerifiedUrl(null);
                }
              }}
              onKeyDown={(e) => {
                if (e.key === 'Enter') {
                  e.preventDefault();
                  void handleCheckUrl();
                }
              }}
              placeholder="https://example.com/your-image.png"
              className="h-10 flex-1 rounded-xl border border-[#1F2B42] bg-[#0C111C] px-3.5 text-xs sm:text-sm text-white placeholder-[#64748B] focus:border-[#2E7BFF] focus:outline-none"
            />
            <button
              type="button"
              onClick={() => void handleCheckUrl()}
              disabled={urlStatus === 'checking'}
              className="inline-flex h-10 shrink-0 items-center justify-center gap-1.5 rounded-xl bg-[#2E7BFF] px-4 text-xs font-semibold text-white hover:bg-[#1D68EC] disabled:opacity-60 cursor-pointer whitespace-nowrap"
            >
              {urlStatus === 'checking' ? (
                <>
                  <Loader2 className="h-3.5 w-3.5 animate-spin" />
                  Checking…
                </>
              ) : (
                'Load Preview'
              )}
            </button>
          </div>

          {urlStatus === 'error' && urlError && (
            <p role="alert" className="flex items-start gap-2 text-xs text-rose-300">
              <AlertCircle className="mt-0.5 h-3.5 w-3.5 shrink-0" />
              <span>{urlError}</span>
            </p>
          )}

          {urlStatus === 'ready' && verifiedUrl && (
            <div className="space-y-3 rounded-xl border border-emerald-500/35 bg-[#0C111C] p-3.5">
              <div className="aspect-video w-full overflow-hidden rounded-lg border border-[#1F2B42] bg-[#06090F]">
                <img
                  src={verifiedUrl}
                  alt="Verified direct image URL preview"
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-contain"
                />
              </div>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="truncate text-[11px] text-emerald-300">
                  Image loaded successfully · Verify reuse rights before publishing
                </span>
                <button
                  type="button"
                  onClick={handleAttachVerifiedUrl}
                  className="inline-flex min-h-[34px] items-center gap-1.5 rounded-lg bg-[#2E7BFF] px-3.5 py-1.5 text-xs font-semibold text-white hover:bg-[#1D68EC] cursor-pointer"
                >
                  <Check className="h-3.5 w-3.5" />
                  Attach Image
                </button>
              </div>
            </div>
          )}
        </div>
      )}

      {/* Selected images preview & management area */}
      {mediaItems.length > 0 && (
        <div className="space-y-2.5 border-t border-[#1F2B42] pt-4">
          <div className="flex items-center justify-between gap-2">
            <span className="text-xs font-semibold text-white">Selected media</span>
            {mediaItems.length > 1 && (
              <button
                type="button"
                onClick={() => onChangeMedia([])}
                className="text-[11px] font-medium text-[#94A3B8] hover:text-rose-300 cursor-pointer"
              >
                Remove all
              </button>
            )}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {mediaItems.map((item) => (
              <div
                key={item.id}
                className="overflow-hidden rounded-xl border border-[#1F2B42] bg-[#06090F] flex flex-col"
              >
                <div className="aspect-video w-full overflow-hidden bg-[#06090F] border-b border-[#1F2B42]">
                  <SafeImage
                    src={item.url}
                    alt={item.title}
                    className="h-full w-full object-contain"
                  />
                </div>
                <div className="flex items-center justify-between gap-2 p-3">
                  <div className="min-w-0 flex-1 space-y-0.5">
                    <p className="truncate text-xs font-medium text-white">{item.title}</p>
                    <p className="truncate text-[10px] text-[#64748B]">
                      {formatSourceLabel(item.source)}
                      {item.attribution ? ` · ${item.attribution}` : ''}
                    </p>
                  </div>
                  <div className="flex items-center gap-1 shrink-0">
                    <button
                      type="button"
                      onClick={() => handleTriggerReplace(item.id)}
                      title="Replace image from device"
                      aria-label={`Replace ${item.title}`}
                      className="flex h-7 w-7 items-center justify-center rounded-lg border border-[#1F2B42] text-[#CBD5E1] hover:border-[#2E7BFF] hover:text-white cursor-pointer"
                    >
                      <RefreshCw className="h-3 w-3" />
                    </button>
                    <button
                      type="button"
                      onClick={() => handleRemove(item.id)}
                      title="Remove image"
                      aria-label={`Remove ${item.title}`}
                      className="flex h-7 w-7 items-center justify-center rounded-lg border border-[#1F2B42] text-[#94A3B8] hover:border-rose-500/45 hover:text-rose-300 cursor-pointer"
                    >
                      <Trash2 className="h-3 w-3" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Honest image scanning notice */}
      <p className="text-[11px] leading-relaxed text-[#64748B]">
        POSTLY scans your headline and post text only — attached images are not automatically security-checked. Review visuals manually for private tabs, badges, or emails before publishing.
      </p>

      {/* Preview modal for demo online search item */}
      {onlinePreviewAsset && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={onlinePreviewAsset.title}
          onClick={() => setOnlinePreviewAsset(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-lg space-y-4 rounded-2xl border border-[#2B3B5A] bg-[#0C111C] p-5 shadow-2xl"
          >
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="text-[11px] font-medium text-amber-300">
                  {onlinePreviewAsset.sourceLabel}
                </p>
                <h3 className="text-base font-semibold text-white">
                  {onlinePreviewAsset.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setOnlinePreviewAsset(null)}
                aria-label="Close preview"
                className="flex h-8 w-8 items-center justify-center rounded-lg text-[#94A3B8] hover:text-white cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <div className="aspect-video w-full overflow-hidden rounded-xl border border-[#1F2B42] bg-[#06090F]">
              <SafeImage
                src={onlinePreviewAsset.url}
                alt={onlinePreviewAsset.title}
                className="h-full w-full object-contain"
              />
            </div>
            <p className="text-xs text-[#94A3B8]">{onlinePreviewAsset.licenseNote}</p>
            <div className="flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setOnlinePreviewAsset(null)}
                className="min-h-[36px] rounded-lg border border-[#1F2B42] px-3.5 text-xs font-medium text-[#CBD5E1] hover:text-white cursor-pointer"
              >
                Close
              </button>
              <button
                type="button"
                onClick={() => {
                  handleAttachDemoAsset(onlinePreviewAsset);
                  setOnlinePreviewAsset(null);
                }}
                className="min-h-[36px] rounded-lg bg-[#2E7BFF] px-4 text-xs font-semibold text-white hover:bg-[#1D68EC] cursor-pointer"
              >
                Select Image
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
