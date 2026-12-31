export interface DailyThought {
  quote: string;
  author: string;
  theme: string;
}

export type DailyTipCategory =
  | 'LinkedIn Writing'
  | 'Communication'
  | 'Privacy'
  | 'Cybersecurity'
  | 'Career Growth';

export interface DailyTip {
  id: string;
  category: DailyTipCategory;
  title: string;
  description: string;
}

export interface SecurityReminder {
  id: string;
  title: string;
  message: string;
}

export const DAILY_THOUGHTS: DailyThought[] = [
  {
    quote: 'Small, consistent steps build the kind of confidence that talent alone never can.',
    author: 'Postly Daily',
    theme: 'Confidence',
  },
  {
    quote: 'Share what you are learning today—someone one step behind you needs that clarity.',
    author: 'Postly Daily',
    theme: 'Learning',
  },
  {
    quote: 'Your voice grows sharper every time you turn a real experience into an honest reflection.',
    author: 'Postly Daily',
    theme: 'Professional development',
  },
  {
    quote: 'Creativity thrives inside thoughtful boundaries. Say one clear thing well.',
    author: 'Postly Daily',
    theme: 'Creativity',
  },
  {
    quote: 'Career growth rarely arrives in a single leap; it compounds from curious habits done well.',
    author: 'Postly Daily',
    theme: 'Career growth',
  },
  {
    quote: 'Clarity is a form of generosity. Respect your reader by writing with intention.',
    author: 'Postly Daily',
    theme: 'Professional development',
  },
  {
    quote: 'Confidence is not having every answer—it is trusting yourself to ask better questions.',
    author: 'Postly Daily',
    theme: 'Confidence',
  },
  {
    quote: 'Every project teaches something worth keeping, even the ones that did not go as planned.',
    author: 'Postly Daily',
    theme: 'Learning',
  },
  {
    quote: 'Original ideas often start as ordinary observations you finally took time to notice.',
    author: 'Postly Daily',
    theme: 'Creativity',
  },
  {
    quote: 'Protect your reputation with the same energy you spend building your network.',
    author: 'Postly Daily',
    theme: 'Career growth',
  },
  {
    quote: 'Progress feels slow in the moment, then unmistakable when you look back a season later.',
    author: 'Postly Daily',
    theme: 'Career growth',
  },
  {
    quote: 'Stay humble enough to learn in public and thoughtful enough to pause before you post.',
    author: 'Postly Daily',
    theme: 'Learning',
  },
  {
    quote: 'Good work speaks quietly; clear writing helps the right people hear it.',
    author: 'Postly Daily',
    theme: 'Professional development',
  },
  {
    quote: 'You do not need to sound like everyone else to be taken seriously.',
    author: 'Postly Daily',
    theme: 'Confidence',
  },
];

export const ALL_DAILY_TIPS: DailyTip[] = [
  {
    id: 'tip-li-1',
    category: 'LinkedIn Writing',
    title: 'Lead with one clear takeaway',
    description: 'The first two lines decide whether readers tap "see more"—put your core idea upfront.',
  },
  {
    id: 'tip-comm-1',
    category: 'Communication',
    title: 'Keep paragraphs bite-sized',
    description: 'One or two sentences per block makes your perspective effortless to scan on mobile.',
  },
  {
    id: 'tip-priv-1',
    category: 'Privacy',
    title: 'Inspect screenshots carefully',
    description: 'Crop out browser tabs, internal chats, and email addresses before sharing visuals.',
  },
  {
    id: 'tip-cs-1',
    category: 'Cybersecurity',
    title: 'Turn on two-factor authentication',
    description: 'Keep your LinkedIn account and primary email protected with hardware or app-based 2FA.',
  },
  {
    id: 'tip-cg-1',
    category: 'Career Growth',
    title: 'Document wins every Friday',
    description: 'A quick 5-minute weekly log makes future posts and performance reviews effortless.',
  },
  {
    id: 'tip-li-2',
    category: 'LinkedIn Writing',
    title: 'End with a genuine question',
    description: 'Invite thoughtful replies instead of generic engagement prompts.',
  },
  {
    id: 'tip-comm-2',
    category: 'Communication',
    title: 'Trade buzzwords for plain words',
    description: 'Clear, direct language earns more trust than dense industry jargon.',
  },
  {
    id: 'tip-priv-2',
    category: 'Privacy',
    title: 'Ask before tagging others',
    description: 'Confirm teammates or clients are comfortable being mentioned publicly.',
  },
  {
    id: 'tip-cs-2',
    category: 'Cybersecurity',
    title: 'Verify shortened links',
    description: 'Use clear, trusted destination URLs so readers know where they are clicking.',
  },
  {
    id: 'tip-cg-2',
    category: 'Career Growth',
    title: 'Share lessons, not just highlights',
    description: 'Honest reflections on what you adjusted often resonate more than polished wins.',
  },
];

export const SECURITY_REMINDERS: SecurityReminder[] = [
  {
    id: 'sec-1',
    title: 'Never share API keys publicly',
    message: 'Double-check code snippets, logs, and screenshots for access tokens or passwords before posting.',
  },
  {
    id: 'sec-2',
    title: 'Avoid revealing confidential project details',
    message: 'Share high-level lessons instead of unreleased roadmaps, internal codenames, or client figures.',
  },
  {
    id: 'sec-3',
    title: 'Review your post before publishing',
    message: 'Pause for 30 seconds and run POSTLY’s scanner to catch overlooked wording or private data.',
  },
  {
    id: 'sec-4',
    title: 'Protect personal and professional info',
    message: 'Keep phone numbers, private emails, badge photos, and internal links out of public updates.',
  },
  {
    id: 'sec-5',
    title: 'Anonymize customer stories',
    message: 'Describe the challenge and takeaway without naming clients unless you have explicit permission.',
  },
];

export function getLocalDaySeed(date = new Date()): number {
  const utcDay = Math.floor(
    Date.UTC(date.getFullYear(), date.getMonth(), date.getDate()) / (1000 * 60 * 60 * 24)
  );
  return utcDay;
}

export function getTodayThought(date = new Date()): DailyThought {
  const seed = getLocalDaySeed(date);
  return DAILY_THOUGHTS[seed % DAILY_THOUGHTS.length];
}

export function getTodayTipsPair(offset = 0, date = new Date()): DailyTip[] {
  const seed = getLocalDaySeed(date);
  const pairStart = ((seed + offset) * 2) % ALL_DAILY_TIPS.length;
  return [
    ALL_DAILY_TIPS[pairStart % ALL_DAILY_TIPS.length],
    ALL_DAILY_TIPS[(pairStart + 1) % ALL_DAILY_TIPS.length],
  ];
}

export function getSecurityReminder(offset = 0, date = new Date()): SecurityReminder {
  const seed = getLocalDaySeed(date);
  return SECURITY_REMINDERS[(seed + offset) % SECURITY_REMINDERS.length];
}

export function formatDashboardDate(date = new Date()): string {
  return date.toLocaleDateString('en-US', {
    weekday: 'long',
    month: 'short',
    day: 'numeric',
  });
}

export function formatShortDateLabel(date = new Date()): string {
  return date.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });
}
