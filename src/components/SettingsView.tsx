import React, { useEffect, useState } from 'react';
import { RotateCcw, Save, Unlink } from 'lucide-react';
import { APP_IMAGES } from '../data/sampleData';
import type { UserProfile, WorkspacePreferences } from '../types';
import { SAMPLE_LINKEDIN_ACCOUNT } from '../utils/linkedinService';
import { LinkedInLogo } from './LinkedInLogo';
import { SafeImage } from './SafeImage';

interface SettingsViewProps {
  user: UserProfile;
  preferences: WorkspacePreferences;
  onUpdateUser: (next: UserProfile) => void;
  onUpdatePreferences: (next: WorkspacePreferences) => void;
  onResetWorkspace: () => void;
  onBackToVerification: () => void;
  onDisconnectLinkedIn: () => void;
}

export const SettingsView: React.FC<SettingsViewProps> = ({
  user,
  preferences,
  onUpdateUser,
  onUpdatePreferences,
  onResetWorkspace,
  onBackToVerification,
  onDisconnectLinkedIn,
}) => {
  const [name, setName] = useState(user.name);
  const [headline, setHeadline] = useState(user.headline);
  const [defaultTone, setDefaultTone] = useState(preferences.defaultTone);
  const [defaultHashtags, setDefaultHashtags] = useState(preferences.defaultHashtags);
  const [autoSaveDrafts, setAutoSaveDrafts] = useState(preferences.autoSaveDrafts);
  const [showCharWarning, setShowCharWarning] = useState(preferences.showCharWarning);
  const [compactPreview, setCompactPreview] = useState(preferences.compactPreview);

  useEffect(() => {
    setName(user.name);
    setHeadline(user.headline);
  }, [user.name, user.headline]);

  useEffect(() => {
    setDefaultTone(preferences.defaultTone);
    setDefaultHashtags(preferences.defaultHashtags);
    setAutoSaveDrafts(preferences.autoSaveDrafts);
    setShowCharWarning(preferences.showCharWarning);
    setCompactPreview(preferences.compactPreview);
  }, [preferences]);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    onUpdateUser({
      ...user,
      name: name.trim() || user.name,
      headline: headline.trim() || user.headline,
    });
    onUpdatePreferences({
      autoSaveDrafts,
      showCharWarning,
      compactPreview,
      defaultTone,
      defaultHashtags: defaultHashtags.trim(),
    });
  };

  return (
    <form onSubmit={handleSave} className="max-w-3xl space-y-8">
      <div className="space-y-1">
        <h1 className="text-2xl sm:text-3xl font-semibold tracking-tight text-white">
          Settings
        </h1>
        <p className="text-sm text-[#94A3B8]">
          Update your preview profile and composer preferences for this local prototype.
        </p>
      </div>

      {/* Connected LinkedIn account section */}
      <section className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 rounded-2xl border border-[#0A66C2]/35 bg-[#0C111C] p-6">
        <div className="flex items-center gap-4 min-w-0">
          <SafeImage
            src={APP_IMAGES.creatorAvatar}
            alt={user.name}
            fallbackLabel={user.name.slice(0, 2).toUpperCase()}
            className="h-12 w-12 shrink-0 rounded-full object-cover border border-[#2B3B5A]"
          />
          <div className="min-w-0 space-y-0.5">
            <div className="flex items-center gap-2">
              <h2 className="truncate text-base font-semibold text-white">{user.name}</h2>
              <LinkedInLogo size={15} />
            </div>
            <p className="truncate font-mono text-xs text-[#60A5FA]">
              {SAMPLE_LINKEDIN_ACCOUNT.profileHandle}
            </p>
            <p className="text-xs text-[#94A3B8]">
              Simulated LinkedIn OAuth connection · No password stored
            </p>
          </div>
        </div>
        <button
          type="button"
          onClick={onDisconnectLinkedIn}
          className="inline-flex min-h-[38px] shrink-0 items-center justify-center gap-1.5 rounded-xl border border-[#1F2B42] bg-[#06090F] px-3.5 py-2 text-xs font-medium text-[#CBD5E1] hover:border-rose-500/45 hover:bg-rose-500/10 hover:text-rose-200 transition-colors cursor-pointer whitespace-nowrap"
        >
          <Unlink className="h-3.5 w-3.5" />
          Disconnect account
        </button>
      </section>

      {/* Profile section */}
      <section className="space-y-5 rounded-2xl border border-[#1F2B42] bg-[#0C111C] p-6">
        <div>
          <h2 className="text-lg font-semibold text-white">Preview profile</h2>
          <p className="text-xs text-[#94A3B8]">
            Shown inside your LinkedIn post preview card ({user.email}).
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="space-y-1.5">
            <label htmlFor="settings-name" className="block text-xs font-medium text-[#CBD5E1]">
              Display name
            </label>
            <input
              id="settings-name"
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full min-h-[42px] rounded-xl border border-[#1F2B42] bg-[#06090F] px-3.5 py-2 text-sm text-white focus:border-[#2E7BFF] focus:outline-none"
            />
          </div>

          <div className="space-y-1.5">
            <label htmlFor="settings-tone" className="block text-xs font-medium text-[#CBD5E1]">
              Default writing tone
            </label>
            <select
              id="settings-tone"
              value={defaultTone}
              onChange={(e) =>
                setDefaultTone(e.target.value as WorkspacePreferences['defaultTone'])
              }
              className="w-full min-h-[42px] rounded-xl border border-[#1F2B42] bg-[#06090F] px-3 py-2 text-sm text-white focus:border-[#2E7BFF] focus:outline-none cursor-pointer"
            >
              <option value="Direct & Clear">Direct & Clear</option>
              <option value="Conversational">Conversational</option>
              <option value="Editorial">Editorial</option>
              <option value="Bold & Punchy">Bold & Punchy</option>
            </select>
          </div>
        </div>

        <div className="space-y-1.5">
          <label htmlFor="settings-headline" className="block text-xs font-medium text-[#CBD5E1]">
            LinkedIn headline (preview only)
          </label>
          <input
            id="settings-headline"
            type="text"
            value={headline}
            onChange={(e) => setHeadline(e.target.value)}
            className="w-full min-h-[42px] rounded-xl border border-[#1F2B42] bg-[#06090F] px-3.5 py-2 text-sm text-white focus:border-[#2E7BFF] focus:outline-none"
          />
        </div>

        <div className="space-y-1.5">
          <label htmlFor="settings-tags" className="block text-xs font-medium text-[#CBD5E1]">
            Default hashtag snippet
          </label>
          <input
            id="settings-tags"
            type="text"
            value={defaultHashtags}
            onChange={(e) => setDefaultHashtags(e.target.value)}
            placeholder="#Design #Product #LinkedIn"
            className="w-full min-h-[42px] rounded-xl border border-[#1F2B42] bg-[#06090F] px-3.5 py-2 text-sm text-white focus:border-[#2E7BFF] focus:outline-none"
          />
        </div>
      </section>

      {/* Workspace toggles */}
      <section className="divide-y divide-[#1F2B42] rounded-2xl border border-[#1F2B42] bg-[#0C111C] px-6">
        <div className="flex items-center justify-between gap-4 py-4">
          <div>
            <p className="text-sm font-medium text-white">Character limit warning</p>
            <p className="text-xs text-[#94A3B8]">
              Highlight the counter when approaching LinkedIn&apos;s 3,000-character cap.
            </p>
          </div>
          <input
            type="checkbox"
            checked={showCharWarning}
            onChange={(e) => setShowCharWarning(e.target.checked)}
            aria-label="Toggle character limit warning"
            className="h-5 w-5 shrink-0 accent-[#2E7BFF] cursor-pointer"
          />
        </div>

        <div className="flex items-center justify-between gap-4 py-4">
          <div>
            <p className="text-sm font-medium text-white">Compact feed preview</p>
            <p className="text-xs text-[#94A3B8]">
              Use tighter text sizing inside the live preview card.
            </p>
          </div>
          <input
            type="checkbox"
            checked={compactPreview}
            onChange={(e) => setCompactPreview(e.target.checked)}
            aria-label="Toggle compact feed preview"
            className="h-5 w-5 shrink-0 accent-[#2E7BFF] cursor-pointer"
          />
        </div>

        <div className="flex items-center justify-between gap-4 py-4">
          <div>
            <p className="text-sm font-medium text-white">Keep local session active</p>
            <p className="text-xs text-[#94A3B8]">
              Remember demo workspace changes in your browser storage.
            </p>
          </div>
          <input
            type="checkbox"
            checked={autoSaveDrafts}
            onChange={(e) => setAutoSaveDrafts(e.target.checked)}
            aria-label="Toggle local session persistence"
            className="h-5 w-5 shrink-0 accent-[#2E7BFF] cursor-pointer"
          />
        </div>
      </section>

      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={onResetWorkspace}
            className="inline-flex min-h-[42px] items-center gap-2 rounded-xl border border-[#1F2B42] bg-[#0C111C] px-4 py-2 text-xs font-medium text-[#CBD5E1] hover:border-[#2B3B5A] hover:text-white transition-colors cursor-pointer"
          >
            <RotateCcw className="h-4 w-4" />
            Reset sample data
          </button>
          <button
            type="button"
            onClick={onBackToVerification}
            className="inline-flex min-h-[42px] items-center gap-2 rounded-xl border border-[#1F2B42] px-4 py-2 text-xs font-medium text-[#94A3B8] hover:text-white transition-colors cursor-pointer"
          >
            Re-run verification screen
          </button>
        </div>

        <button
          type="submit"
          className="inline-flex min-h-[42px] items-center gap-2 rounded-xl bg-[#2E7BFF] px-5 py-2.5 text-sm font-semibold text-white electric-glow transition-all hover:bg-[#1D68EC] cursor-pointer whitespace-nowrap"
        >
          <Save className="h-4 w-4" />
          Save changes
        </button>
      </div>
    </form>
  );
};
