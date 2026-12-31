import React from 'react';
import {
  BookmarkCheck,
  FilePenLine,
  Images,
  LayoutDashboard,
  Menu,
} from 'lucide-react';
import type { NavSection } from '../types';

interface MobileBottomNavProps {
  activeSection: NavSection;
  draftCount: number;
  isDrawerOpen: boolean;
  onSelectSection: (section: NavSection) => void;
  onOpenDrawer: () => void;
}

const SECONDARY_SECTIONS: ReadonlySet<NavSection> = new Set([
  'library',
  'history',
  'settings',
  'help',
]);

export const MobileBottomNav: React.FC<MobileBottomNavProps> = ({
  activeSection,
  draftCount,
  isDrawerOpen,
  onSelectSection,
  onOpenDrawer,
}) => {
  const items: Array<{
    id: NavSection;
    label: string;
    icon: React.ComponentType<{ className?: string }>;
  }> = [
    { id: 'dashboard', label: 'Home', icon: LayoutDashboard },
    { id: 'create', label: 'Create', icon: FilePenLine },
    { id: 'inspiration', label: 'Gallery', icon: Images },
    { id: 'drafts', label: 'Drafts', icon: BookmarkCheck },
  ];

  const isMenuActive = isDrawerOpen || SECONDARY_SECTIONS.has(activeSection);

  return (
    <nav
      aria-label="Mobile navigation"
      className="fixed inset-x-0 bottom-0 z-30 border-t border-[#1F2B42] bg-[#090D16]/95 backdrop-blur-md pb-[env(safe-area-inset-bottom)] lg:hidden"
    >
      <div className="grid grid-cols-5 items-stretch">
        {items.map((item) => {
          const Icon = item.icon;
          const isActive = !isDrawerOpen && activeSection === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => onSelectSection(item.id)}
              aria-current={isActive ? 'page' : undefined}
              className={`relative flex min-h-[58px] flex-col items-center justify-center gap-1 px-1 text-[11px] font-medium transition-colors cursor-pointer touch-manipulation ${
                isActive ? 'text-[#60A5FA]' : 'text-[#94A3B8] active:text-white'
              }`}
            >
              {isActive && (
                <span
                  aria-hidden="true"
                  className="absolute top-0 left-1/2 h-[2px] w-8 -translate-x-1/2 rounded-full bg-[#2E7BFF] shadow-[0_0_10px_rgba(46,123,255,0.9)]"
                />
              )}
              <span className="relative flex items-center justify-center">
                <Icon className="h-5 w-5" />
                {item.id === 'drafts' && draftCount > 0 && (
                  <span
                    aria-label={`${draftCount} saved drafts`}
                    className="absolute -right-2.5 -top-1.5 flex h-4 min-w-[16px] items-center justify-center rounded-full bg-[#2E7BFF] px-1 font-mono text-[9px] font-semibold text-white tabular-nums"
                  >
                    {draftCount > 99 ? '99+' : draftCount}
                  </span>
                )}
              </span>
              <span className="truncate">{item.label}</span>
            </button>
          );
        })}

        <button
          type="button"
          onClick={onOpenDrawer}
          aria-expanded={isDrawerOpen}
          aria-controls="mobile-navigation-drawer"
          aria-label="Open full navigation menu"
          className={`relative flex min-h-[58px] flex-col items-center justify-center gap-1 px-1 text-[11px] font-medium transition-colors cursor-pointer touch-manipulation ${
            isMenuActive ? 'text-[#60A5FA]' : 'text-[#94A3B8] active:text-white'
          }`}
        >
          {isMenuActive && (
            <span
              aria-hidden="true"
              className="absolute top-0 left-1/2 h-[2px] w-8 -translate-x-1/2 rounded-full bg-[#2E7BFF] shadow-[0_0_10px_rgba(46,123,255,0.9)]"
            />
          )}
          <Menu className="h-5 w-5" />
          <span className="truncate">Menu</span>
        </button>
      </div>
    </nav>
  );
};
