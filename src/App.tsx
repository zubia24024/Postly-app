/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useCallback, useEffect, useState } from 'react';
import { Menu, Plus } from 'lucide-react';
import { AuthScreen } from './components/AuthScreen';
import { BrandMark } from './components/BrandMark';
import { CreatePostView } from './components/CreatePostView';
import { DashboardHome } from './components/DashboardHome';
import { DraftsView } from './components/DraftsView';
import { HelpSupportView } from './components/HelpSupportView';
import { HistoryView } from './components/HistoryView';
import { InspirationView } from './components/InspirationView';
import { LibraryView } from './components/LibraryView';
import { MobileBottomNav } from './components/MobileBottomNav';
import { SettingsView } from './components/SettingsView';
import { Sidebar } from './components/Sidebar';
import { ToastContainer } from './components/ToastContainer';
import { VerificationScreen } from './components/VerificationScreen';
import type {
  AuthStage,
  InspirationItem,
  LibraryTemplate,
  MediaAttachment,
  NavSection,
  PostCategory,
  PostItem,
  SecurityStatus,
  ToastNotice,
  UserProfile,
  WorkspacePreferences,
} from './types';
import {
  clearDemoSession,
  DEMO_SESSION_KEY,
  loadDemoSession,
  saveDemoSession,
} from './utils/demoSession';
import type { LinkedInProfile } from './utils/linkedinService';
import {
  loadInspiration,
  loadPosts,
  loadPreferences,
  loadTemplates,
  loadUser,
  resetDemoWorkspace,
  saveInspiration,
  savePosts,
  savePreferences,
  saveStage,
  saveTemplates,
  saveUser,
} from './utils/storage';

const SECTION_LABELS: Record<NavSection, string> = {
  dashboard: 'Dashboard',
  create: 'Create Post',
  library: 'My Library',
  inspiration: 'Images & Inspiration',
  drafts: 'Saved Drafts',
  history: 'Post History',
  settings: 'Settings',
  help: 'Help & Support',
};

const VALID_SECTIONS = new Set<NavSection>(Object.keys(SECTION_LABELS) as NavSection[]);

function readSectionFromHash(): NavSection | null {
  if (typeof window === 'undefined') return null;
  const raw = window.location.hash.replace(/^#\/?/, '').trim().toLowerCase();
  return VALID_SECTIONS.has(raw as NavSection) ? (raw as NavSection) : null;
}

function writeSectionHash(section: NavSection, replace = false): void {
  if (typeof window === 'undefined') return;
  const targetHash = `#${section}`;
  if (window.location.hash === targetHash) return;
  if (replace) {
    window.history.replaceState(null, '', targetHash);
  } else {
    window.history.pushState(null, '', targetHash);
  }
}

function clearSectionHash(): void {
  if (typeof window === 'undefined' || !window.location.hash) return;
  window.history.replaceState(null, '', `${window.location.pathname}${window.location.search}`);
}

function formatShortNow(): string {
  const now = new Date();
  return now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
}

function formatShortDate(): string {
  return new Date().toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });
}

export default function App() {
  const [initialSession] = useState(() => loadDemoSession());
  const [stage, setStage] = useState<AuthStage>(() => (initialSession ? 'app' : 'auth'));
  const [verifiedEmail, setVerifiedEmail] = useState<string>(
    () => initialSession?.email ?? loadUser().verifiedEmail
  );
  const [user, setUser] = useState<UserProfile>(() => {
    const storedUser = loadUser();
    if (!initialSession) return storedUser;
    return {
      ...storedUser,
      name: initialSession.name,
      email: initialSession.email,
      headline: initialSession.headline ?? storedUser.headline,
      verifiedEmail: initialSession.email,
    };
  });
  const [posts, setPosts] = useState<PostItem[]>(() => loadPosts());
  const [templates, setTemplates] = useState<LibraryTemplate[]>(() => loadTemplates());
  const [inspiration, setInspiration] = useState<InspirationItem[]>(() => loadInspiration());
  const [preferences, setPreferences] = useState<WorkspacePreferences>(() => loadPreferences());

  const [activeSection, setActiveSection] = useState<NavSection>(
    () => (initialSession ? readSectionFromHash() ?? 'dashboard' : 'dashboard')
  );
  const [returnToCreate, setReturnToCreate] = useState(false);
  const [editingDraft, setEditingDraft] = useState<PostItem | null>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [toasts, setToasts] = useState<ToastNotice[]>([]);

  const navigateToSection = useCallback(
    (
      section: NavSection,
      options?: { replaceHash?: boolean; keepReturnToCreate?: boolean }
    ) => {
      setActiveSection(section);
      setMobileMenuOpen(false);
      if (!options?.keepReturnToCreate) {
        setReturnToCreate(false);
      }
      writeSectionHash(section, options?.replaceHash ?? false);
    },
    []
  );

  useEffect(() => {
    saveStage(stage);
  }, [stage]);

  // Reset viewport scroll position when moving between pages or auth stages
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [activeSection, stage]);

  // Keep activeSection synchronized with browser Back/Forward hash navigation
  useEffect(() => {
    if (stage !== 'app') return;
    if (!readSectionFromHash()) {
      writeSectionHash(activeSection, true);
    }

    const handleHashChange = () => {
      const next = readSectionFromHash();
      if (next) {
        setActiveSection(next);
        setMobileMenuOpen(false);
        if (next !== 'inspiration') setReturnToCreate(false);
      }
    };

    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, [stage]);

  // Keep demo session synchronized across open tabs in the same browser
  useEffect(() => {
    const handleStorageChange = (event: StorageEvent) => {
      if (event.key !== DEMO_SESSION_KEY) return;
      const nextSession = loadDemoSession();
      if (!nextSession) {
        setEditingDraft(null);
        setReturnToCreate(false);
        setMobileMenuOpen(false);
        setActiveSection('dashboard');
        clearSectionHash();
        setStage('auth');
      } else {
        setUser((prev) => ({
          ...prev,
          name: nextSession.name,
          email: nextSession.email,
          headline: nextSession.headline ?? prev.headline,
          verifiedEmail: nextSession.email,
        }));
        setReturnToCreate(false);
        setMobileMenuOpen(false);
        setActiveSection('dashboard');
        writeSectionHash('dashboard', true);
        setStage('app');
      }
    };

    window.addEventListener('storage', handleStorageChange);
    return () => window.removeEventListener('storage', handleStorageChange);
  }, []);

  useEffect(() => {
    saveUser(user);
  }, [user]);

  useEffect(() => {
    savePosts(posts);
  }, [posts]);

  useEffect(() => {
    saveTemplates(templates);
  }, [templates]);

  useEffect(() => {
    saveInspiration(inspiration);
  }, [inspiration]);

  useEffect(() => {
    savePreferences(preferences);
  }, [preferences]);

  const pushToast = (message: string, variant: ToastNotice['variant'] = 'info') => {
    const id = `toast-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
    setToasts((prev) => [...prev.slice(-2), { id, message, variant }]);
    window.setTimeout(() => {
      setToasts((prev) => prev.filter((item) => item.id !== id));
    }, 3200);
  };

  const dismissToast = (id: string) => {
    setToasts((prev) => prev.filter((item) => item.id !== id));
  };

  const handleCopyText = async (text: string, label = 'Copied to clipboard') => {
    try {
      await navigator.clipboard.writeText(text);
      pushToast(label, 'success');
    } catch {
      pushToast('Clipboard unavailable in this browser preview.', 'error');
    }
  };

  // Flow handlers: Welcome -> LinkedIn OAuth (simulated) -> Dashboard
  const handleVerified = (email: string) => {
    if (email) {
      setVerifiedEmail(email);
      setUser((prev) => ({ ...prev, verifiedEmail: email }));
    }
    setStage('auth');
  };

  const handleLinkedInConnected = (profile: LinkedInProfile) => {
    saveDemoSession({
      name: profile.name,
      email: profile.email,
      headline: profile.headline,
      provider: 'linkedin-oauth-demo',
    });
    setVerifiedEmail(profile.email);
    setUser((prev) => ({
      ...prev,
      name: profile.name,
      email: profile.email,
      headline: profile.headline,
      verifiedEmail: profile.email,
    }));
    setReturnToCreate(false);
    setMobileMenuOpen(false);
    setActiveSection('dashboard');
    writeSectionHash('dashboard', true);
    setStage('app');
    pushToast(`Connected as ${profile.name} (simulated LinkedIn session).`, 'success');
  };

  const handleDisconnectAccount = () => {
    clearDemoSession();
    setEditingDraft(null);
    setReturnToCreate(false);
    setMobileMenuOpen(false);
    setActiveSection('dashboard');
    clearSectionHash();
    pushToast('LinkedIn account disconnected.', 'info');
  };

  const handleLogout = () => {
    clearDemoSession();
    setEditingDraft(null);
    setReturnToCreate(false);
    setMobileMenuOpen(false);
    setActiveSection('dashboard');
    clearSectionHash();
    setStage('auth');
    pushToast('LinkedIn account disconnected from demo workspace.', 'info');
  };

  // Post actions
  const handleSaveDraft = (payload: {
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
  }) => {
    const timestamp = `Today, ${formatShortNow()}`;
    if (payload.id) {
      setPosts((prev) =>
        prev.map((item) =>
          item.id === payload.id
            ? {
                ...item,
                ...payload,
                id: item.id,
                updatedAt: timestamp,
              }
            : item
        )
      );
      pushToast('Draft updated.', 'success');
    } else {
      const nextDraft: PostItem = {
        id: `post-draft-${Date.now()}`,
        title: payload.title,
        content: payload.content,
        category: payload.category,
        hasCoverImage: payload.hasCoverImage,
        selectedImageUrl: payload.selectedImageUrl,
        selectedImageTitle: payload.selectedImageTitle,
        mediaItems: payload.mediaItems,
        securityStatus: payload.securityStatus,
        findingsCount: payload.findingsCount,
        aiEnhancedContent: payload.aiEnhancedContent,
        status: 'draft',
        updatedAt: timestamp,
      };
      setPosts((prev) => [nextDraft, ...prev]);
      setEditingDraft(nextDraft);
      pushToast('Saved to Drafts.', 'success');
    }
  };

  const handlePublishPost = (payload: {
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
  }) => {
    const dateLabel = formatShortDate();
    if (payload.id) {
      setPosts((prev) =>
        prev.map((item) =>
          item.id === payload.id
            ? {
                ...item,
                ...payload,
                id: item.id,
                status: 'published',
                updatedAt: dateLabel,
                publishedAt: dateLabel,
                impressions: item.impressions ?? 1240,
                likes: item.likes ?? 28,
                comments: item.comments ?? 4,
                reposts: item.reposts ?? 2,
              }
            : item
        )
      );
    } else {
      const newPost: PostItem = {
        id: `post-pub-${Date.now()}`,
        title: payload.title,
        content: payload.content,
        category: payload.category,
        hasCoverImage: payload.hasCoverImage,
        selectedImageUrl: payload.selectedImageUrl,
        selectedImageTitle: payload.selectedImageTitle,
        mediaItems: payload.mediaItems,
        securityStatus: payload.securityStatus,
        findingsCount: payload.findingsCount,
        aiEnhancedContent: payload.aiEnhancedContent,
        status: 'published',
        updatedAt: dateLabel,
        publishedAt: dateLabel,
        impressions: 1240,
        likes: 28,
        comments: 4,
        reposts: 2,
      };
      setPosts((prev) => [newPost, ...prev]);
    }
    setEditingDraft(null);
    navigateToSection('history');
    pushToast('Saved to Post History.', 'success');
  };

  const handleEditPost = (post: PostItem) => {
    if (post.status === 'published') {
      setEditingDraft({
        ...post,
        id: '',
        status: 'draft',
        title: `${post.title} (revised)`,
      });
    } else {
      setEditingDraft(post);
    }
    navigateToSection('create');
  };

  const handlePublishDraftById = (id: string) => {
    const dateLabel = formatShortDate();
    setPosts((prev) =>
      prev.map((item) =>
        item.id === id
          ? {
              ...item,
              status: 'published',
              updatedAt: dateLabel,
              publishedAt: dateLabel,
              impressions: item.impressions ?? 980,
              likes: item.likes ?? 19,
              comments: item.comments ?? 3,
              reposts: item.reposts ?? 1,
            }
          : item
      )
    );
    pushToast('Moved to Post History.', 'success');
  };

  const handleDuplicateDraft = (draft: PostItem) => {
    const copy: PostItem = {
      ...draft,
      id: `post-draft-${Date.now()}`,
      title: `${draft.title} (copy)`,
      updatedAt: `Today, ${formatShortNow()}`,
      status: 'draft',
    };
    setPosts((prev) => [copy, ...prev]);
    pushToast('Draft duplicated.', 'info');
  };

  const handleDeletePost = (id: string) => {
    setPosts((prev) => prev.filter((item) => item.id !== id));
    if (editingDraft?.id === id) setEditingDraft(null);
    pushToast('Post removed.', 'info');
  };

  const handleReuseAsDraft = (post: PostItem) => {
    const reused: PostItem = {
      id: `post-draft-${Date.now()}`,
      title: `${post.title} (draft)`,
      content: post.content,
      category: post.category,
      hasCoverImage: post.hasCoverImage,
      selectedImageUrl: post.selectedImageUrl,
      selectedImageTitle: post.selectedImageTitle,
      securityStatus: post.securityStatus,
      findingsCount: post.findingsCount,
      status: 'draft',
      updatedAt: `Today, ${formatShortNow()}`,
    };
    setPosts((prev) => [reused, ...prev]);
    setEditingDraft(reused);
    navigateToSection('create');
    pushToast('Opened copy inside Create Post.', 'info');
  };

  // Library template actions
  const handleUseTemplate = (template: LibraryTemplate) => {
    setTemplates((prev) =>
      prev.map((item) =>
        item.id === template.id ? { ...item, usesCount: item.usesCount + 1 } : item
      )
    );
    setEditingDraft({
      id: '',
      title: template.title,
      content: template.content,
      category: template.category,
      status: 'draft',
      updatedAt: `Today, ${formatShortNow()}`,
      hasCoverImage: false,
    });
    navigateToSection('create');
    pushToast(`Loaded "${template.title}" template.`, 'info');
  };

  const handleToggleTemplateSave = (id: string) => {
    setTemplates((prev) =>
      prev.map((item) => (item.id === id ? { ...item, saved: !item.saved } : item))
    );
  };

  const handleAddTemplate = (payload: {
    title: string;
    category: PostCategory;
    description: string;
    content: string;
  }) => {
    const next: LibraryTemplate = {
      id: `tpl-${Date.now()}`,
      ...payload,
      saved: true,
      usesCount: 0,
    };
    setTemplates((prev) => [next, ...prev]);
    pushToast('Template added to My Library.', 'success');
  };

  const handleDeleteTemplate = (id: string) => {
    setTemplates((prev) => prev.filter((item) => item.id !== id));
    pushToast('Template deleted.', 'info');
  };

  // Images & Inspiration actions
  const handleToggleInspirationSave = (id: string) => {
    setInspiration((prev) =>
      prev.map((item) => (item.id === id ? { ...item, saved: !item.saved } : item))
    );
  };

  const handleUseInspiration = (item: InspirationItem, includeCaption: boolean) => {
    const nextAttachment: MediaAttachment = {
      id: `media-gallery-${item.id}-${Date.now()}`,
      url: item.imageUrl,
      title: item.title,
      source: 'gallery',
      attribution: item.themeLabel || item.designStyle,
    };

    setEditingDraft((prev) => {
      const existingMedia: MediaAttachment[] =
        prev?.mediaItems && prev.mediaItems.length > 0
          ? prev.mediaItems
          : prev?.selectedImageUrl
            ? [
                {
                  id: `media-prev-${prev.id || 'draft'}`,
                  url: prev.selectedImageUrl,
                  title: prev.selectedImageTitle || 'Attached visual',
                  source: 'gallery',
                },
              ]
            : [];

      const alreadyIncluded = existingMedia.some((m) => m.url === item.imageUrl);
      const mergedMedia = alreadyIncluded
        ? existingMedia
        : [...existingMedia, nextAttachment];

      return {
        id: prev?.status === 'draft' && prev.id ? prev.id : '',
        title: includeCaption ? item.title : prev?.title || '',
        content: includeCaption ? item.sampleCaption : prev?.content || '',
        category: includeCaption ? item.postCategory : prev?.category || item.postCategory,
        status: 'draft',
        updatedAt: `Today, ${formatShortNow()}`,
        hasCoverImage: true,
        selectedImageUrl: mergedMedia[0]?.url ?? item.imageUrl,
        selectedImageTitle: mergedMedia[0]?.title ?? item.title,
        mediaItems: mergedMedia,
        aiEnhancedContent: includeCaption ? undefined : prev?.aiEnhancedContent,
      };
    });
    navigateToSection('create');
    pushToast(
      includeCaption
        ? `Loaded design and caption from "${item.title}".`
        : `Attached "${item.title}" to your post.`,
      'success'
    );
  };

  const handleResetWorkspace = () => {
    const restored = resetDemoWorkspace();
    setPosts(restored.posts);
    setTemplates(restored.templates);
    setInspiration(restored.inspiration);
    setPreferences(restored.preferences);
    setEditingDraft(null);
    pushToast('Sample workspace data restored.', 'success');
  };

  const drafts = posts.filter((p) => p.status === 'draft');
  const published = posts.filter((p) => p.status === 'published');

  return (
    <div className="min-h-screen bg-[#06090F] text-[#F8FAFC]">
      {stage === 'verify' && (
        <VerificationScreen initialEmail={verifiedEmail} onVerified={handleVerified} />
      )}

      {stage === 'auth' && (
        <AuthScreen
          onLinkedInConnected={handleLinkedInConnected}
          onDisconnectAccount={handleDisconnectAccount}
          onBackToVerification={() => setStage('verify')}
        />
      )}

      {stage === 'app' && (
        <div className="min-h-screen bg-[#06090F]">
          <Sidebar
            activeSection={activeSection}
            onSelectSection={(section) => navigateToSection(section)}
            onLogout={handleLogout}
            draftCount={drafts.length}
            isOpenMobile={mobileMenuOpen}
            onCloseMobile={() => setMobileMenuOpen(false)}
            user={user}
          />

          <div className="lg:pl-64 flex min-h-screen flex-col pb-[calc(4.75rem+env(safe-area-inset-bottom))] lg:pb-0">
            <header className="sticky top-0 z-20 flex h-16 items-center justify-between gap-4 border-b border-[#1F2B42] bg-[#06090F]/90 px-4 sm:px-6 lg:px-10 backdrop-blur-md">
              <div className="flex items-center gap-3 min-w-0">
                <button
                  type="button"
                  onClick={() => setMobileMenuOpen(true)}
                  aria-expanded={mobileMenuOpen}
                  aria-controls="mobile-navigation-drawer"
                  aria-label="Open navigation menu"
                  className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#1F2B42] bg-[#0C111C] text-[#E2E8F0] hover:border-[#2E7BFF] lg:hidden cursor-pointer"
                >
                  <Menu className="h-5 w-5" />
                </button>
                <button
                  type="button"
                  onClick={() => navigateToSection('dashboard')}
                  aria-label="Go to Dashboard"
                  className="lg:hidden focus:outline-none cursor-pointer"
                >
                  <BrandMark compact />
                </button>
                <div className="flex items-center gap-2 text-sm min-w-0">
                  <button
                    type="button"
                    onClick={() => navigateToSection('dashboard')}
                    className="hidden sm:inline text-[#64748B] hover:text-white transition-colors whitespace-nowrap cursor-pointer"
                  >
                    Postly
                  </button>
                  <span aria-hidden="true" className="hidden sm:inline text-[#334155]">
                    /
                  </span>
                  <span className="truncate font-semibold text-white">
                    {SECTION_LABELS[activeSection]}
                  </span>
                </div>
              </div>

              <div className="flex items-center gap-3 shrink-0">
                {activeSection !== 'create' && (
                  <button
                    type="button"
                    onClick={() => {
                      setEditingDraft(null);
                      navigateToSection('create');
                    }}
                    className="inline-flex min-h-[38px] items-center gap-1.5 rounded-xl bg-[#2E7BFF] px-4 py-2 text-xs font-semibold text-white electric-glow transition-all hover:bg-[#1D68EC] cursor-pointer whitespace-nowrap shrink-0"
                  >
                    <Plus className="h-3.5 w-3.5" />
                    <span className="hidden sm:inline">Create New Post</span>
                    <span className="sm:hidden">New</span>
                  </button>
                )}
              </div>
            </header>

            <main
              key={activeSection}
              className="animate-view-enter mx-auto w-full max-w-[1220px] flex-1 px-4 py-6 sm:px-6 sm:py-8 lg:px-10 lg:py-10"
            >
              {activeSection === 'dashboard' && (
                <DashboardHome
                  user={user}
                  onCreatePost={() => {
                    setEditingDraft(null);
                    navigateToSection('create');
                  }}
                />
              )}

              {activeSection === 'create' && (
                <CreatePostView
                  user={user}
                  preferences={preferences}
                  editingDraft={editingDraft}
                  onSaveDraft={handleSaveDraft}
                  onPublishPost={handlePublishPost}
                  onOpenInspiration={(snapshot) => {
                    setEditingDraft({
                      id: snapshot.id,
                      title: snapshot.title,
                      content: snapshot.content,
                      category: snapshot.category,
                      status: 'draft',
                      updatedAt: `Today, ${formatShortNow()}`,
                      hasCoverImage: snapshot.mediaItems.length > 0,
                      selectedImageUrl: snapshot.mediaItems[0]?.url,
                      selectedImageTitle: snapshot.mediaItems[0]?.title,
                      mediaItems: snapshot.mediaItems,
                      aiEnhancedContent: snapshot.aiEnhancedContent,
                    });
                    setReturnToCreate(true);
                    navigateToSection('inspiration', { keepReturnToCreate: true });
                  }}
                  onCopyText={handleCopyText}
                  onClearEditing={() => setEditingDraft(null)}
                />
              )}

              {activeSection === 'library' && (
                <LibraryView
                  templates={templates}
                  drafts={drafts}
                  savedPosts={published}
                  inspiration={inspiration}
                  onUseTemplate={handleUseTemplate}
                  onToggleSave={handleToggleTemplateSave}
                  onAddTemplate={handleAddTemplate}
                  onDeleteTemplate={handleDeleteTemplate}
                  onEditDraft={handleEditPost}
                  onUseInspiration={handleUseInspiration}
                  onToggleSaveInspiration={handleToggleInspirationSave}
                  onOpenInspiration={() => navigateToSection('inspiration')}
                  onCopyText={handleCopyText}
                  onCreateNew={() => {
                    setEditingDraft(null);
                    navigateToSection('create');
                  }}
                />
              )}

              {activeSection === 'inspiration' && (
                <InspirationView
                  items={inspiration}
                  user={user}
                  onToggleSave={handleToggleInspirationSave}
                  onUseVisual={handleUseInspiration}
                  onBackToCreate={
                    returnToCreate ? () => navigateToSection('create') : undefined
                  }
                />
              )}

              {activeSection === 'drafts' && (
                <DraftsView
                  drafts={drafts}
                  onEditDraft={handleEditPost}
                  onPublishDraft={handlePublishDraftById}
                  onDuplicateDraft={handleDuplicateDraft}
                  onDeleteDraft={handleDeletePost}
                  onCreateNew={() => {
                    setEditingDraft(null);
                    navigateToSection('create');
                  }}
                />
              )}

              {activeSection === 'history' && (
                <HistoryView
                  posts={published}
                  onReuseAsDraft={handleReuseAsDraft}
                  onDeletePost={handleDeletePost}
                  onCopyText={handleCopyText}
                  onCreateNew={() => {
                    setEditingDraft(null);
                    navigateToSection('create');
                  }}
                />
              )}

              {activeSection === 'settings' && (
                <SettingsView
                  user={user}
                  preferences={preferences}
                  onUpdateUser={(next) => {
                    setUser(next);
                    if (loadDemoSession()) {
                      saveDemoSession({
                        name: next.name,
                        email: next.email,
                        headline: next.headline,
                        provider: 'linkedin-oauth-demo',
                      });
                    }
                    pushToast('Profile settings saved.', 'success');
                  }}
                  onUpdatePreferences={(next) => {
                    setPreferences(next);
                  }}
                  onResetWorkspace={handleResetWorkspace}
                  onBackToVerification={() => setStage('verify')}
                  onDisconnectLinkedIn={handleLogout}
                />
              )}

              {activeSection === 'help' && <HelpSupportView defaultEmail={user.email} />}
            </main>
          </div>

          <MobileBottomNav
            activeSection={activeSection}
            draftCount={drafts.length}
            isDrawerOpen={mobileMenuOpen}
            onSelectSection={(section) => navigateToSection(section)}
            onOpenDrawer={() => setMobileMenuOpen(true)}
          />
        </div>
      )}

      <ToastContainer toasts={toasts} onDismiss={dismissToast} />
    </div>
  );
}
