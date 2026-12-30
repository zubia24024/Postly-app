import type {
  InspirationItem,
  LibraryTemplate,
  PostItem,
  UserProfile,
  WorkspacePreferences,
} from '../types';

export const APP_IMAGES = {
  authVisual: '/src/assets/images/postly_auth_visual_1798531565708.jpg',
  creatorAvatar: '/src/assets/images/postly_creator_avatar_1798531565629.jpg',
  editorialCover: '/src/assets/images/postly_editorial_cover_1798531565417.jpg',
  galleryAnnouncement: '/src/assets/images/gallery_announcement_1798643231291.jpg',
  galleryAchievement: '/src/assets/images/gallery_achievement_1798643231354.jpg',
  galleryExperience: '/src/assets/images/gallery_experience_1798643231568.jpg',
  galleryTechnology: '/src/assets/images/gallery_technology_1798643232628.jpg',
  galleryBusiness: '/src/assets/images/gallery_business_1798643231336.jpg',
  galleryCareer: '/src/assets/images/gallery_career_1798643233135.jpg',
} as const;

export const DEFAULT_USER: UserProfile = {
  name: 'Maya Patel',
  email: 'maya.patel@studio-demo.com',
  headline: 'Product Designer & Content Creator · Sharing notes on UI craft & career growth',
  verifiedEmail: 'maya.patel@studio-demo.com',
  joinedDate: 'Dec 2026',
};

export const DEFAULT_PREFERENCES: WorkspacePreferences = {
  autoSaveDrafts: true,
  showCharWarning: true,
  compactPreview: false,
  defaultTone: 'Direct & Clear',
  defaultHashtags: '#Design #Product #LinkedInCreators',
};

export const INITIAL_POSTS: PostItem[] = [
  {
    id: 'post-draft-1',
    title: 'Project Apollo sprint update (review needed)',
    category: 'Announcement',
    status: 'draft',
    updatedAt: 'Today, 09:40 AM',
    securityStatus: 'red',
    findingsCount: 5,
    selectedImageUrl: APP_IMAGES.galleryAnnouncement,
    selectedImageTitle: 'Keynote Stage & Atrium',
    content: `Big update from our Tuesday sprint on Project Apollo!

We finally crossed $2.4M ARR this quarter and our internal roadmap stays strictly confidential until next month, so do not share this outside the team yet.

Quick debug note I pasted earlier:
API key: sk-demo1234567890abcdef
Temp password: LaunchPass2026!

If anyone wants early access to the unreleased feature, ping me directly at alex.morgan@internal-acme.io or (415) 555-0194.

Proud of what the crew built this month!`,
  },
  {
    id: 'post-draft-2',
    title: 'Why simple hooks outperform loud openers',
    category: 'Insight',
    status: 'draft',
    updatedAt: 'Yesterday, 06:15 PM',
    securityStatus: 'green',
    findingsCount: 0,
    hasCoverImage: true,
    selectedImageUrl: APP_IMAGES.editorialCover,
    selectedImageTitle: 'Editorial Prism Desk',
    content: `Most LinkedIn posts lose readers in the first two lines — not because the idea is weak, but because the opener tries too hard to sound clever.

Here is the three-part structure I switched to this month:

1. Start with one concrete observation people already recognize.
2. Share the exact adjustment you made (numbers or steps, no vague hype).
3. Close with one specific question that invites a real story.

Simple framing respects the reader's scroll.

What is one opening line style you instantly skip on your feed?

#ContentStrategy #Writing #LinkedInCreators`,
  },
  {
    id: 'post-draft-3',
    title: 'Q1 planning notes — double-check roadmap wording',
    category: 'Insight',
    status: 'draft',
    updatedAt: 'Dec 26, 2026',
    securityStatus: 'yellow',
    findingsCount: 2,
    content: `Wrapping up our early Q1 planning sessions this week.

A quick reminder to review every internal roadmap assumption before locking down your team priorities. Our confidential draft goals look ambitious, and pacing matters more than piling on extra initiatives.

What is one habit that helps your team stay focused in January?

#ProductLeadership #TeamPlanning #Focus`,
  },
  {
    id: 'post-pub-1',
    title: 'Three lessons from rewriting 30 headlines',
    category: 'Insight',
    status: 'published',
    updatedAt: 'Dec 24, 2026',
    publishedAt: 'Dec 24, 2026',
    securityStatus: 'green',
    findingsCount: 0,
    selectedImageUrl: APP_IMAGES.galleryTechnology,
    selectedImageTitle: 'Optical Precision Macro',
    impressions: 18420,
    likes: 412,
    comments: 68,
    reposts: 31,
    content: `Last month I rewrote 30 headlines before publishing a single post.

Here is what changed in the numbers:

- Specific timeframes beat generic advice
- Cutting filler adjectives made the hook easier to scan on mobile
- Ending with a clear takeaway doubled my saves

Good writing usually starts by deleting the first sentence you typed.

#Copywriting #CreatorEconomy #LinkedIn`,
  },
  {
    id: 'post-pub-2',
    title: 'A quiet habit that improved my feedback calls',
    category: 'Story',
    status: 'published',
    updatedAt: 'Dec 19, 2026',
    publishedAt: 'Dec 19, 2026',
    securityStatus: 'green',
    findingsCount: 0,
    selectedImageUrl: APP_IMAGES.galleryExperience,
    selectedImageTitle: 'Collaborative Studio Session',
    impressions: 12750,
    likes: 289,
    comments: 44,
    reposts: 19,
    content: `Six months ago, our design reviews ran over time every Tuesday.

We tried one tiny change: spend the first 5 minutes reading context silently before anyone unmutes.

The result: sharper feedback, fewer repeated questions, and everyone left with clear next steps.

Sometimes better collaboration is just better pacing.

#TeamCulture #DesignOps #Leadership`,
  },
  {
    id: 'post-pub-3',
    title: 'Notes on sharing team milestones responsibly',
    category: 'Announcement',
    status: 'published',
    updatedAt: 'Dec 12, 2026',
    publishedAt: 'Dec 12, 2026',
    securityStatus: 'yellow',
    findingsCount: 1,
    selectedImageUrl: APP_IMAGES.galleryBusiness,
    selectedImageTitle: 'Twilight Skyline Architecture',
    impressions: 9640,
    likes: 215,
    comments: 29,
    reposts: 24,
    content: `Sharing work updates publicly is rewarding, but keeping sensitive company details protected matters just as much.

Before sharing a win from a client contract or milestone, I run through a quick mental check:
- Does this mention any private numbers or unannounced names?
- Would my teammate feel comfortable seeing this screenshot externally?
- Is the core lesson clear without private context?

Thoughtful sharing builds trust both inside and outside your company.

#ProfessionalGrowth #DigitalSafety #LinkedIn`,
  },
  {
    id: 'post-pub-4',
    title: 'Stop waiting for the perfect posting schedule',
    category: 'Tip',
    status: 'published',
    updatedAt: 'Dec 06, 2026',
    publishedAt: 'Dec 06, 2026',
    securityStatus: 'green',
    findingsCount: 0,
    selectedImageUrl: APP_IMAGES.galleryCareer,
    selectedImageTitle: 'Focused Career Desk',
    impressions: 7310,
    likes: 164,
    comments: 21,
    reposts: 11,
    content: `Consistency gets much easier when you stop chasing the "ideal" minute on the algorithm chart.

Pick two mornings you can realistically write for 20 minutes. Draft on Tuesday, scan and edit on Wednesday, share when it reads cleanly.

A repeatable rhythm beats a frantic sprint.

#PersonalBrand #Productivity #Writing`,
  },
];

export const INITIAL_TEMPLATES: LibraryTemplate[] = [
  {
    id: 'tpl-1',
    title: 'Lesson Learned Framework',
    category: 'Story',
    description: 'Turn a small mistake or project pivot into a clear, relatable takeaway.',
    saved: true,
    usesCount: 14,
    content: `I used to think [common belief].

Then [specific situation happened] and forced me to rethink it.

Here are the 3 adjustments that actually made a difference:

1. [First concrete step]
2. [Second concrete step]
3. [Third concrete step]

If you are working through something similar right now, start with #2 first.

What lesson took you longer to learn than expected?

#CareerGrowth #LessonsLearned`,
  },
  {
    id: 'tpl-2',
    title: 'Contrarian Observation',
    category: 'Insight',
    description: 'Challenge a noisy trend calmly with structured reasoning and evidence.',
    saved: true,
    usesCount: 9,
    content: `Unpopular opinion: [popular tactic] is overrated for most [audience].

It looks great in screenshots, but in practice:

- [Hidden cost or drawback #1]
- [Hidden cost or drawback #2]

What works more reliably instead:

[Practical alternative in 2 crisp sentences].

Curious how your team is approaching this lately.

#Strategy #WorkSmart`,
  },
  {
    id: 'tpl-3',
    title: '6-Slide Carousel Script',
    category: 'Carousel',
    description: 'Compact outline structured to keep readers swiping from hook to takeaway.',
    saved: false,
    usesCount: 6,
    content: `Here is a quick framework for [topic] you can use this week:

Slide 1 — Hook: [Bold, clear promise]
Slide 2 — Context: [Why this matters right now]
Slide 3 — Mistake: [What most people get wrong]
Slide 4 — Fix: [The simpler workflow]
Slide 5 — Example: [Real snapshot or mini case]
Slide 6 — Summary: [One checklist line to bookmark]

Which slide would you expand first?

#Framework #ContentDesign`,
  },
  {
    id: 'tpl-4',
    title: 'Safe Product Milestone Note',
    category: 'Announcement',
    description: 'Share a launch or prototype update cleanly without exposing internal details.',
    saved: true,
    usesCount: 11,
    content: `Small milestone today: [milestone in plain words].

A few weeks ago, we noticed [general user friction].

So we built [public-ready solution] with three priorities:
- Keep setup clear and fast
- Remove noisy menus
- Protect sensitive details before sharing

Huge thanks to everyone who tested early drafts and gave candid feedback.

#ProductLaunch #BuildInPublic`,
  },
  {
    id: 'tpl-5',
    title: 'Quick Tactical Checklist',
    category: 'Tip',
    description: 'Actionable bullet format designed for quick reading and high bookmarks.',
    saved: false,
    usesCount: 18,
    content: `Before hitting publish on your next [deliverable], run this 60-second check:

- Can someone grasp the main point in 3 seconds?
- Did you remove private details, emails, or internal figures?
- Did you replace vague buzzwords with an example?
- Does the ending invite a genuine reply?

Small edits compound fast.

#Checklist #Productivity`,
  },
];

export const INITIAL_INSPIRATION: InspirationItem[] = [
  {
    id: 'insp-1',
    title: 'Keynote Stage & Atrium',
    category: 'Professional Announcements',
    imageUrl: APP_IMAGES.galleryAnnouncement,
    description: 'Minimalist corporate atrium with cool blue uplighting for product launches and speaking announcements.',
    designStyle: 'Editorial Architecture · 16:9',
    postCategory: 'Announcement',
    saved: true,
    sampleCaption: `Excited to share a milestone we have been working toward for months.

Today we are opening early access to our newest release — focused on making everyday workflows calmer, safer, and easier to review.

Thank you to everyone on the team who brought this from whiteboard sketches to launch day.

#Announcement #ProductLaunch #Teamwork`,
  },
  {
    id: 'insp-2',
    title: 'Ascending Milestone Blocks',
    category: 'Personal Achievements',
    imageUrl: APP_IMAGES.galleryAchievement,
    description: 'Matte obsidian and dark titanium steps with subtle blue edge light, ideal for awards, promotions, or reflections.',
    designStyle: 'Minimalist Still Life · 16:9',
    postCategory: 'Story',
    saved: true,
    sampleCaption: `One year ago, I set a quiet goal to step outside my comfort zone and share what I was learning publicly.

Progress rarely feels dramatic day to day — it compounds one consistent step at a time.

Grateful for the mentors, teammates, and thoughtful conversations along the way.

#Milestone #PersonalGrowth #Reflection`,
  },
  {
    id: 'insp-3',
    title: 'Collaborative Studio Session',
    category: 'Work Experiences',
    imageUrl: APP_IMAGES.galleryExperience,
    description: 'Authentic editorial shot of sketching ideas around a dark studio table — great for team lessons and culture posts.',
    designStyle: 'Documentary Studio · 16:9',
    postCategory: 'Story',
    saved: false,
    sampleCaption: `My favorite part of building products is still the messy notebook stage before a single screen is polished.

When everyone sketches their perspective on the same problem first, the sharpest ideas surface twice as fast.

What team ritual helps your group think most clearly?

#WorkCulture #Collaboration #DesignProcess`,
  },
  {
    id: 'insp-4',
    title: 'Optical Precision Macro',
    category: 'Technology and Innovation',
    imageUrl: APP_IMAGES.galleryTechnology,
    description: 'Clean glass and dark anodized aluminum geometry with a focused electric blue light beam for tech and engineering insights.',
    designStyle: 'Macro Tech Editorial · 16:9',
    postCategory: 'Insight',
    saved: true,
    sampleCaption: `Good engineering often looks invisible to the end user.

The hardest part of innovation is not adding ten more capabilities — it is refining the core system until it feels effortless, predictable, and trustworthy.

What tool has quietly earned a permanent spot in your daily stack?

#Technology #Innovation #Engineering`,
  },
  {
    id: 'insp-5',
    title: 'Twilight Skyline Architecture',
    category: 'Business Updates',
    imageUrl: APP_IMAGES.galleryBusiness,
    description: 'Modern glass skyline at blue twilight — suited for quarterly reflections, partnerships, and leadership notes.',
    designStyle: 'Executive Twilight · 16:9',
    postCategory: 'Announcement',
    saved: false,
    sampleCaption: `Wrapping up the quarter with a clear reminder: sustainable momentum beats short-term noise.

We focused on listening closely to customer feedback, protecting trust, and improving the fundamentals that matter most long term.

Here is to an intentional, steady next chapter.

#BusinessStrategy #Leadership #Growth`,
  },
  {
    id: 'insp-6',
    title: 'Focused Career Desk',
    category: 'Career Development',
    imageUrl: APP_IMAGES.galleryCareer,
    description: 'Balanced dark flat-lay with journal, pen, glasses, and ambient blue desk lamp for career advice and mentorship posts.',
    designStyle: 'Flat-Lay Editorial · 16:9',
    postCategory: 'Tip',
    saved: false,
    sampleCaption: `Three small habits that helped me grow faster than any productivity app:

1. Keep a weekly 10-minute log of decisions and outcomes.
2. Ask for feedback while a draft is 40% finished, not 99%.
3. Protect one uninterrupted block each morning for deep work.

Which habit has had the biggest impact on your career so far?

#CareerDevelopment #Learning #Productivity`,
  },
];

export const HELP_FAQS = [
  {
    id: 'faq-1',
    question: 'How does the confidential information scanner work?',
    answer:
      'In this frontend prototype, "Scan My Post" runs a local pattern-based check looking for common sensitive items like API keys, passwords, email addresses, phone numbers, internal phrasing, project codenames, and financial references. It cannot detect every possible secret and is not a production DLP tool — always review your post manually before sharing.',
  },
  {
    id: 'faq-2',
    question: 'Does "Enhance with AI" overwrite my original draft?',
    answer:
      'Never. Your original post stays intact in the editor so you can compare it side-by-side with the separate enhanced suggestion. You decide whether to keep editing manually, copy the enhanced version, or save it as a new draft.',
  },
  {
    id: 'faq-3',
    question: 'What do the Red, Yellow, and Green security statuses mean?',
    answer:
      'Red means potentially confidential credentials, tokens, or contact info were detected. Yellow means internal wording, project names, or business figures need further manual review. Green means no issues were detected by the prototype scanner.',
  },
  {
    id: 'faq-4',
    question: 'How do I attach a visual from Images & Inspiration?',
    answer:
      'Open Images & Inspiration from the left sidebar, browse by category, preview any sample post design, and click "Use Visual in Post". It attaches directly inside Create Post where you can pair it with your own writing or sample caption.',
  },
  {
    id: 'faq-5',
    question: 'Where are my drafts, demo session, and templates saved?',
    answer:
      'Everything in this prototype is stored locally in your browser using localStorage. No real LinkedIn credentials are requested, and nothing is published directly to LinkedIn.',
  },
];
