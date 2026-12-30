import {
  DEFAULT_PREFERENCES,
  DEFAULT_USER,
  INITIAL_INSPIRATION,
  INITIAL_POSTS,
  INITIAL_TEMPLATES,
} from '../data/sampleData';
import type {
  AuthStage,
  InspirationItem,
  LibraryTemplate,
  PostItem,
  UserProfile,
  WorkspacePreferences,
} from '../types';

const STORAGE_KEYS = {
  stage: 'postly_stage_v1',
  user: 'postly_user_v1',
  posts: 'postly_posts_v2',
  templates: 'postly_templates_v1',
  inspiration: 'postly_inspiration_v1',
  prefs: 'postly_prefs_v1',
  accounts: 'postly_accounts_v1',
} as const;

export interface StoredAccount {
  name: string;
  email: string;
  password: string;
}

function readJson<T>(key: string, fallback: T): T {
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

function writeJson<T>(key: string, value: T): void {
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Ignore storage quota errors in restricted browsing contexts
  }
}

export function loadStage(): AuthStage {
  const stage = readJson<AuthStage>(STORAGE_KEYS.stage, 'verify');
  if (stage === 'verify' || stage === 'auth' || stage === 'app') return stage;
  return 'verify';
}

export function saveStage(stage: AuthStage): void {
  writeJson(STORAGE_KEYS.stage, stage);
}

export function loadUser(): UserProfile {
  return readJson<UserProfile>(STORAGE_KEYS.user, DEFAULT_USER);
}

export function saveUser(user: UserProfile): void {
  writeJson(STORAGE_KEYS.user, user);
}

export function loadPosts(): PostItem[] {
  return readJson<PostItem[]>(STORAGE_KEYS.posts, INITIAL_POSTS);
}

export function savePosts(posts: PostItem[]): void {
  writeJson(STORAGE_KEYS.posts, posts);
}

export function loadTemplates(): LibraryTemplate[] {
  return readJson<LibraryTemplate[]>(STORAGE_KEYS.templates, INITIAL_TEMPLATES);
}

export function saveTemplates(templates: LibraryTemplate[]): void {
  writeJson(STORAGE_KEYS.templates, templates);
}

export function loadInspiration(): InspirationItem[] {
  return readJson<InspirationItem[]>(STORAGE_KEYS.inspiration, INITIAL_INSPIRATION);
}

export function saveInspiration(items: InspirationItem[]): void {
  writeJson(STORAGE_KEYS.inspiration, items);
}

export function loadPreferences(): WorkspacePreferences {
  return readJson<WorkspacePreferences>(STORAGE_KEYS.prefs, DEFAULT_PREFERENCES);
}

export function savePreferences(prefs: WorkspacePreferences): void {
  writeJson(STORAGE_KEYS.prefs, prefs);
}

export function loadAccounts(): StoredAccount[] {
  return readJson<StoredAccount[]>(STORAGE_KEYS.accounts, [
    {
      name: DEFAULT_USER.name,
      email: DEFAULT_USER.email,
      password: 'Password123',
    },
  ]);
}

export function saveAccounts(accounts: StoredAccount[]): void {
  writeJson(STORAGE_KEYS.accounts, accounts);
}

export function resetDemoWorkspace(): {
  posts: PostItem[];
  templates: LibraryTemplate[];
  inspiration: InspirationItem[];
  preferences: WorkspacePreferences;
} {
  savePosts(INITIAL_POSTS);
  saveTemplates(INITIAL_TEMPLATES);
  saveInspiration(INITIAL_INSPIRATION);
  savePreferences(DEFAULT_PREFERENCES);
  return {
    posts: INITIAL_POSTS,
    templates: INITIAL_TEMPLATES,
    inspiration: INITIAL_INSPIRATION,
    preferences: DEFAULT_PREFERENCES,
  };
}
