export type AuthStage = 'verify' | 'auth' | 'app';

export type NavSection =
  | 'dashboard'
  | 'create'
  | 'library'
  | 'inspiration'
  | 'drafts'
  | 'history'
  | 'settings'
  | 'help';

export type PostCategory = 'Insight' | 'Story' | 'Carousel' | 'Announcement' | 'Tip';

export type PostStatus = 'draft' | 'published';

export type SecurityStatus = 'red' | 'yellow' | 'green' | 'unscanned';

export type FlagSeverity = 'high' | 'review';

export type FlagCategory =
  | 'Credentials & Passwords'
  | 'API Keys & Tokens'
  | 'Email & Contact Info'
  | 'Internal Company Info'
  | 'Confidential Project'
  | 'Financial / Business Info';

export interface ScanFinding {
  id: string;
  start: number;
  end: number;
  match: string;
  category: FlagCategory;
  severity: FlagSeverity;
  reason: string;
  warning: string;
  redactedPlaceholder: string;
}

export interface ScanResult {
  status: 'red' | 'yellow' | 'green';
  findings: ScanFinding[];
  scannedAt: string;
  disclaimer: string;
}

export type MediaSourceType = 'device' | 'gallery' | 'online-demo' | 'url';

export interface MediaAttachment {
  id: string;
  url: string;
  title: string;
  source: MediaSourceType;
  attribution?: string;
  licenseNote?: string;
  fileType?: string;
}

export interface PostItem {
  id: string;
  title: string;
  content: string;
  category: PostCategory;
  status: PostStatus;
  updatedAt: string;
  publishedAt?: string;
  hasCoverImage?: boolean;
  selectedImageUrl?: string;
  selectedImageTitle?: string;
  mediaItems?: MediaAttachment[];
  securityStatus?: SecurityStatus;
  findingsCount?: number;
  aiEnhancedContent?: string;
  impressions?: number;
  likes?: number;
  comments?: number;
  reposts?: number;
}

export interface LibraryTemplate {
  id: string;
  title: string;
  category: PostCategory;
  description: string;
  content: string;
  saved: boolean;
  usesCount: number;
}

export type InspirationCategory =
  | 'Corporate'
  | 'Pastel'
  | 'Minimal'
  | 'Dark'
  | 'Creative'
  | 'Professional Announcements'
  | 'Personal Achievements'
  | 'Work Experiences'
  | 'Technology & Innovation'
  | 'Business Updates'
  | 'Career Development';

export type DesignThemeTag =
  | 'Light'
  | 'Dark'
  | 'Minimal'
  | 'Pastel'
  | 'Gradient'
  | 'Corporate';

export interface InspirationItem {
  id: string;
  title: string;
  category: InspirationCategory;
  collections?: InspirationCategory[];
  imageUrl: string;
  description: string;
  designStyle: string;
  themeLabel?: string;
  sampleCaption: string;
  postCategory: PostCategory;
  saved: boolean;
  themes?: DesignThemeTag[];
  colorSchemeId?: string;
  palettePreview?: string[];
  layoutType?: string;
}

export interface UserProfile {
  name: string;
  email: string;
  headline: string;
  verifiedEmail: string;
  joinedDate: string;
}

export interface WorkspacePreferences {
  autoSaveDrafts: boolean;
  showCharWarning: boolean;
  compactPreview: boolean;
  defaultTone: 'Direct & Clear' | 'Conversational' | 'Editorial' | 'Bold & Punchy';
  defaultHashtags: string;
}

export interface ToastNotice {
  id: string;
  message: string;
  variant: 'info' | 'success' | 'error';
}
