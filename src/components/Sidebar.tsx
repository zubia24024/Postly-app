import React, { useEffect } from 'react';
import {
  BookmarkCheck,
  Clock,
  FilePenLine,
  HelpCircle,
  Images,
  LayoutDashboard,
  Library,
  LogOut,
  Settings,
  X,
} from 'lucide-react';
import { APP_IMAGES } from '../data/sampleData';
import type { NavSection, UserProfile } from '../types';
import { BrandMark } from './BrandMark';
import { SafeImage } from './SafeImage';

interface SidebarProps {
  activeSection: NavSection;
  onSelectSection: (section: NavSection) => void;
  onLogout: () => void;
  draftCount: number;
  isOpenMobile: boolean;
  onCloseMobile: () => void;
  user: UserProfile;
}

const PRIMARY_NAV: Array<{
  id: NavSection;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
}> = [
  { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { id: 'create', label: 'Create Post', icon: FilePenLine },
  { id: 'library', label: 'My Library', icon: Library },
  { id: 'inspiration', label: 'Images & Inspiration', icon: Images },
  { id: 'drafts', label: 'Saved Drafts', icon: BookmarkCheck },
  { id: 'history', label: 'Post History', icon: Clock },
];

const SECONDARY_NAV: Array<{
  id: NavSection;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
}> = [
  { id: 'settings', label: 'Settings', icon: Settings },
  { id: 'help', label: 'Help & Support', icon: HelpCircle },
];

export const Sidebar: React.FC<SidebarProps> = ({
  activeSection,
  onSelectSection,
  onLogout,
  draftCount,
  isOpenMobile,
  onCloseMobile,
  user,
}) => {
  useEffect(() => {
    if (!isOpenMobile) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onCloseMobile();
    };
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpenMobile, onCloseMobile]);

  const handleSelect = (section: NavSection) => {
    onSelectSection(section);
    onCloseMobile();
  };

  const renderNavContent = () => (
    <div className="flex h-full flex-col justify-between bg-[#090D16] border-r border-[#1F2B42]">
      <div>
        <div className="flex h-16 items-center justify-between border-b border-[#1F2B42] px-5">
          <button
            type="button"
            onClick={() => handleSelect('dashboard')}
            aria-label="Go to Dashboard"
            className="focus:outline-none cursor-pointer"
          >
            <BrandMark />
          </button>
          <button
            type="button"
            onClick={onCloseMobile}
            aria-label="Close navigation menu"
            className="flex h-9 w-9 items-center justify-center rounded-lg text-[#94A3B8] hover:bg-[#172033] hover:text-white lg:hidden cursor-pointer"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <nav aria-label="Workspace navigation" className="px-3 py-5 space-y-6">
          <ul className="space-y-1">
            {PRIMARY_NAV.map((item) => {
              const Icon = item.icon;
              const isActive = activeSection === item.id;
              return (
                <li key={item.id}>
                  <button
                    type="button"
                    onClick={() => handleSelect(item.id)}
                    aria-current={isActive ? 'page' : undefined}
                    className={`group flex w-full min-h-[42px] items-center justify-between gap-2.5 rounded-xl px-3.5 py-2.5 text-sm font-medium transition-all duration-150 cursor-pointer whitespace-nowrap ${
                      isActive
                        ? 'bg-[#2E7BFF] text-white shadow-[0_0_22px_-6px_rgba(46,123,255,0.72)]'
                        : 'text-[#94A3B8] hover:bg-[#111827] hover:text-white'
                    }`}
                  >
                    <span className="flex items-center gap-3 min-w-0">
                      <Icon
                        className={`h-4 w-4 shrink-0 ${
                          isActive ? 'text-white' : 'text-[#64748B] group-hover:text-[#60A5FA]'
                        }`}
                      />
                      <span className="truncate">{item.label}</span>
                    </span>
                    {item.id === 'drafts' && draftCount > 0 && (
                      <span
                        className={`font-mono text-xs tabular-nums ${
                          isActive ? 'text-white/90' : 'text-[#64748B]'
                        }`}
                      >
                        {draftCount}
                      </span>
                    )}
                  </button>
                </li>
              );
            })}
          </ul>

          <div className="border-t border-[#1F2B42]/80 pt-5">
            <ul className="space-y-1">
              {SECONDARY_NAV.map((item) => {
                const Icon = item.icon;
                const isActive = activeSection === item.id;
                return (
                  <li key={item.id}>
                    <button
                      type="button"
                      onClick={() => handleSelect(item.id)}
                      aria-current={isActive ? 'page' : undefined}
                      className={`group flex w-full min-h-[42px] items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm font-medium transition-all duration-150 cursor-pointer whitespace-nowrap ${
                        isActive
                          ? 'bg-[#2E7BFF] text-white shadow-[0_0_22px_-6px_rgba(46,123,255,0.72)]'
                          : 'text-[#94A3B8] hover:bg-[#111827] hover:text-white'
                      }`}
                    >
                      <Icon
                        className={`h-4 w-4 shrink-0 ${
                          isActive ? 'text-white' : 'text-[#64748B] group-hover:text-[#60A5FA]'
                        }`}
                      />
                      <span className="truncate">{item.label}</span>
                    </button>
                  </li>
                );
              })}

              <li>
                <button
                  type="button"
                  onClick={() => {
                    onCloseMobile();
                    onLogout();
                  }}
                  className="group flex w-full min-h-[42px] items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm font-medium text-[#94A3B8] transition-all duration-150 hover:bg-rose-500/12 hover:text-rose-300 cursor-pointer whitespace-nowrap"
                >
                  <LogOut className="h-4 w-4 shrink-0 text-[#64748B] group-hover:text-rose-400" />
                  <span>Logout</span>
                </button>
              </li>
            </ul>
          </div>
        </nav>
      </div>

      <div className="border-t border-[#1F2B42] p-4">
        <button
          type="button"
          onClick={() => handleSelect('settings')}
          aria-label="Open account settings"
          className="flex w-full items-center gap-3 rounded-xl p-2 text-left transition-colors hover:bg-[#111827] cursor-pointer"
        >
          <SafeImage
            src={APP_IMAGES.creatorAvatar}
            alt={user.name}
            fallbackLabel={user.name.slice(0, 2).toUpperCase()}
            className="h-9 w-9 shrink-0 rounded-full object-cover border border-[#2B3B5A]"
          />
          <div className="min-w-0 flex-1">
            <p className="truncate text-sm font-medium text-[#F8FAFC]">{user.name}</p>
            <p className="truncate text-xs text-[#64748B]">{user.email}</p>
          </div>
        </button>
      </div>
    </div>
  );

  return (
    <>
      <aside className="hidden lg:fixed lg:inset-y-0 lg:left-0 lg:z-30 lg:block lg:w-64">
        {renderNavContent()}
      </aside>

      {isOpenMobile && (
        <div
          id="mobile-navigation-drawer"
          role="dialog"
          aria-modal="true"
          aria-label="Navigation menu"
          className="fixed inset-0 z-50 lg:hidden"
        >
          <div
            aria-hidden="true"
            onClick={onCloseMobile}
            className="absolute inset-0 bg-black/70 backdrop-blur-sm transition-opacity"
          />
          <aside className="relative z-10 h-full w-72 max-w-[82vw] shadow-2xl overflow-y-auto">
            {renderNavContent()}
          </aside>
        </div>
      )}
    </>
  );
};
