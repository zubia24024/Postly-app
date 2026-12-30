/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useState } from 'react';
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
import { SettingsView } from './components/SettingsView';
import { Sidebar } from './components/Sidebar';
import { ToastContainer } from './components/ToastContainer';
import { VerificationScreen } from './components/VerificationScreen';
import { DEFAULT_USER } from './data/sampleData';
import type {
  AuthStage,
  InspirationItem,
  LibraryTemplate,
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
import {
  loadAccounts,
  loadInspiration,
  loadPosts,
  loadPreferences,
  loadTemplates,
  loadUser,
  resetDemoWorkspace,
  saveAccounts,
  saveInspiration,
  savePosts,
  savePreferences,
  saveStage,
  saveTemplates,
  saveUser,
  type StoredAccount,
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
  const [authInitialMode, setAuthInitialMode] = useState<'signup' | 'login'>('signup');
  const [verifiedEmail, setVerifiedEmail] = useState<string>(
    () => initialSession?.email ?? loadUser().verifiedEmail
  );
  const [accounts, setAccounts] = useState<StoredAccount[]>(() => loadAccounts());
  const [user, setUser] = useState<UserProfile>(() => {
    const storedUser = loadUser();
    if (!initialSession) return storedUser;
    return {
      ...storedUser,
      name: initialSession.name,
      email: initialSession.email,
      verifiedEmail: initialSession.email,
    };
  });
  const [posts, setPosts] = useState<PostItem[]>(() => loadPosts());
  const [templates, setTemplates] = useState<LibraryTemplate[]>(() => loadTemplates());
  const [inspiration, setInspiration] = useState<InspirationItem[]>(() => loadInspiration());
  const [preferences, setPreferences] = useState<WorkspacePreferences>(() => loadPreferences());

  const [activeSection, setActiveSection] = useState<NavSection>('dashboard');
  const [editingDraft, setEditingDraft] = useState<PostItem | null>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [toasts, setToasts] = useState<ToastNotice[]>([]);

  useEffect(() => {
    saveStage(stage);
  }, [stage]);

  // Keep demo session synchronized across open tabs in the same browser
  useEffect(() => {
    const handleStorageChange = (event: StorageEvent) => {
      if (event.key !== DEMO_SESSION_KEY) return;
      const nextSession = loadDemoSession();
      if (!nextSession) {
        setEditingDraft(null);
        setActiveSection('dashboard');
        setAuthInitialMode('login');
        setStage('auth');
      } else {
        setUser((prev) => ({
          ...prev,
          name: nextSession.name,
          email: nextSession.email,
          verifiedEmail: nextSession.email,
        }));
        setActiveSection('dashboard');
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

  useEffect(() => {
    saveAccounts(accounts);
  }, [accounts]);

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

  // Flow handlers: Welcome -> Sign-up/Login -> Dashboard
  const handleVerified = (email: string) => {
    if (email) {
      setVerifiedEmail(email);
      setUser((prev) => ({ ...prev, verifiedEmail: email }));
    }
    setStage('auth');
  };

  const handleSignInSuccess = (account: StoredAccount) => {
    saveDemoSession({ name: account.name, email: account.email });
    setUser((prev) => ({
      ...prev,
      name: account.name,
      email: account.email,
      headline: prev.headline || DEFAULT_USER.headline,
      verifiedEmail: account.email,
    }));
    setActiveSection('dashboard');
    setStage('app');
    pushToast(`Welcome back, ${account.name.split(' ')[0]}.`, 'success');
  };

  const handleSignUpSuccess = (account: StoredAccount) => {
    saveDemoSession({ name: account.name, email: account.email });
    setAccounts((prev) => [...prev, account]);
    setUser({
      name: account.name,
      email: account.email,
      headline: 'Creator on Postly · Sharing practical notes & ideas',
      verifiedEmail: account.email,
      joinedDate: formatShortDate(),
    });
    setActiveSection('dashboard');
    setStage('app');
    pushToast('Demo account created. Welcome to Postly.', 'success');
  };

  const handleLogout = () => {
    clearDemoSession();
    setEditingDraft(null);
    setActiveSection('dashboard');
    setAuthInitialMode('login');
    setStage('auth');
    pushToast('Signed out of demo workspace.', 'info');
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
    setActiveSection('history');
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
    setActiveSection('create');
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
    setActiveSection('create');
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
    setActiveSection('create');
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
    setEditingDraft((prev) => ({
      id: prev?.status === 'draft' && prev.id ? prev.id : '',
      title: includeCaption ? item.title : prev?.title || item.title,
      content: includeCaption ? item.sampleCaption : prev?.content || '',
      category: includeCaption ? item.postCategory : prev?.category || item.postCategory,
      status: 'draft',
      updatedAt: `Today, ${formatShortNow()}`,
      hasCoverImage: true,
      selectedImageUrl: item.imageUrl,
      selectedImageTitle: item.title,
    }));
    setActiveSection('create');
    pushToast(
      includeCaption
        ? `Loaded visual and caption from "${item.title}".`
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
          key={authInitialMode}
          verifiedEmail={verifiedEmail}
          accounts={accounts}
          initialMode={authInitialMode}
          onSignInSuccess={handleSignInSuccess}
          onSignUpSuccess={handleSignUpSuccess}
          onBackToVerification={() => setStage('verify')}
        />
      )}

      {stage === 'app' && (
        <div className="min-h-screen bg-[#06090F]">
          <Sidebar
            activeSection={activeSection}
            onSelectSection={setActiveSection}
            onLogout={handleLogout}
            draftCount={drafts.length}
            isOpenMobile={mobileMenuOpen}
            onCloseMobile={() => setMobileMenuOpen(false)}
            user={user}
          />

          <div className="lg:pl-64 flex min-h-screen flex-col">
            <header className="sticky top-0 z-20 flex h-16 items-center justify-between gap-4 border-b border-[#1F2B42] bg-[#06090F]/90 px-4 sm:px-6 lg:px-10 backdrop-blur-md">
              <div className="flex items-center gap-3 min-w-0">
                <button
                  type="button"
                  onClick={() => setMobileMenuOpen(true)}
                  aria-label="Open navigation menu"
                  className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#1F2B42] bg-[#0C111C] text-[#E2E8F0] hover:border-[#2E7BFF] lg:hidden cursor-pointer"
                >
                  <Menu className="h-5 w-5" />
                </button>
                <div className="lg:hidden">
                  <BrandMark compact />
                </div>
                <div className="flex items-center gap-2 text-sm min-w-0">
                  <span className="hidden sm:inline text-[#64748B] whitespace-nowrap">
                    Postly
                  </span>
                  <span className="hidden sm:inline text-[#334155]">/</span>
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
                      setActiveSection('create');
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
                  posts={posts}
                  templates={templates}
                  inspiration={inspiration}
                  onNavigate={setActiveSection}
                  onEditPost={handleEditPost}
                  onUseTemplate={handleUseTemplate}
                  onUseInspiration={handleUseInspiration}
                />
              )}

              {activeSection === 'create' && (
                <CreatePostView
                  user={user}
                  preferences={preferences}
                  editingDraft={editingDraft}
                  onSaveDraft={handleSaveDraft}
                  onPublishPost={handlePublishPost}
                  onOpenInspiration={() => setActiveSection('inspiration')}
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
                  onOpenInspiration={() => setActiveSection('inspiration')}
                  onCopyText={handleCopyText}
                />
              )}

              {activeSection === 'inspiration' && (
                <InspirationView
                  items={inspiration}
                  user={user}
                  onToggleSave={handleToggleInspirationSave}
                  onUseVisual={handleUseInspiration}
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
                    setActiveSection('create');
                  }}
                />
              )}

              {activeSection === 'history' && (
                <HistoryView
                  posts={published}
                  onReuseAsDraft={handleReuseAsDraft}
                  onDeletePost={handleDeletePost}
                  onCopyText={handleCopyText}
                />
              )}

              {activeSection === 'settings' && (
                <SettingsView
                  user={user}
                  preferences={preferences}
                  onUpdateUser={(next) => {
                    setUser(next);
                    if (loadDemoSession()) {
                      saveDemoSession({ name: next.name, email: next.email });
                    }
                    pushToast('Profile settings saved.', 'success');
                  }}
                  onUpdatePreferences={(next) => {
                    setPreferences(next);
                  }}
                  onResetWorkspace={handleResetWorkspace}
                  onBackToVerification={() => setStage('verify')}
                />
              )}

              {activeSection === 'help' && <HelpSupportView defaultEmail={user.email} />}
            </main>
          </div>
        </div>
      )}

      <ToastContainer toasts={toasts} onDismiss={dismissToast} />
    </div>
  );
}
