import type {
  InspirationItem,
  LibraryTemplate,
  PostItem,
  UserProfile,
  WorkspacePreferences,
} from '../types';
import { POST_DESIGN_IMAGES } from './postDesignArtwork';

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
  // Sky Blue & White collection
  {
    id: 'insp-sky-1',
    title: 'Horizon Split Announcement',
    category: 'Professional Announcements',
    collections: ['Professional Announcements', 'Corporate'],
    imageUrl: POST_DESIGN_IMAGES.skyHorizonAnnouncement,
    description: 'Asymmetric white and soft sky-blue split banner with navy headline accents for new roles, launches, and company milestones.',
    designStyle: 'Split Banner',
    themeLabel: 'Sky Blue & White',
    postCategory: 'Announcement',
    saved: true,
    themes: ['Light', 'Corporate'],
    colorSchemeId: 'sky-white',
    palettePreview: ['#E0F2FE', '#FFFFFF', '#0284C7', '#0F294A'],
    layoutType: 'Split Banner',
    sampleCaption: `Excited to share a new chapter starting today.

Over the past few months, our focus has been simple: build calmer workflows, communicate with clarity, and stay thoughtful about every detail we share.

Grateful to everyone who helped turn early ideas into a real launch.

#Announcement #CareerUpdate #Leadership`,
  },
  {
    id: 'insp-sky-2',
    title: 'Clear Milestone Frame',
    category: 'Personal Achievements',
    collections: ['Personal Achievements', 'Minimal'],
    imageUrl: POST_DESIGN_IMAGES.skyMilestoneFrame,
    description: 'Elevated white certificate frame resting on soft ice-blue matting with crisp navy serif typography for personal achievements.',
    designStyle: 'Framed Card',
    themeLabel: 'Sky Blue & White',
    postCategory: 'Story',
    saved: true,
    themes: ['Light', 'Minimal'],
    colorSchemeId: 'sky-white',
    palettePreview: ['#E6F4FE', '#FFFFFF', '#38BDF8', '#0F294A'],
    layoutType: 'Framed Card',
    sampleCaption: `Twelve months ago, I committed to documenting what I learned each week — even when it felt small.

Looking back today, the real milestone is not just the output. It is the habit of showing up with curiosity and honesty.

Thank you to the mentors and peers who encouraged every step.

#Milestone #Learning #PersonalGrowth`,
  },
  {
    id: 'insp-sky-3',
    title: 'Career Journey Timeline',
    category: 'Career Development',
    collections: ['Career Development', 'Corporate'],
    imageUrl: POST_DESIGN_IMAGES.skyCareerTimeline,
    description: 'Three connected milestone cards on a pale sky-blue canvas highlighting progression from learning to building and sharing.',
    designStyle: 'Step Timeline',
    themeLabel: 'Sky Blue & White',
    postCategory: 'Tip',
    saved: false,
    themes: ['Light', 'Corporate'],
    colorSchemeId: 'sky-white',
    palettePreview: ['#F0F9FF', '#FFFFFF', '#0284C7', '#0F294A'],
    layoutType: 'Step Timeline',
    sampleCaption: `Every meaningful step in my career followed the same three-stage rhythm:

01. Learn — ask simple questions and listen closely to feedback.
02. Build — turn rough ideas into projects people can actually use.
03. Share — pass along the practical notes that helped along the way.

Which stage are you spending most of your energy on right now?

#CareerDevelopment #GrowthMindset #LinkedIn`,
  },
  {
    id: 'insp-sky-4',
    title: 'Studio Notes Editorial',
    category: 'Work Experiences',
    collections: ['Work Experiences', 'Minimal'],
    imageUrl: POST_DESIGN_IMAGES.skyEditorialQuote,
    description: 'Magazine-style quote panel paired with three structured navy-and-sky takeaway blocks for thoughtful workplace reflections.',
    designStyle: 'Editorial Quote',
    themeLabel: 'Sky Blue & White',
    postCategory: 'Story',
    saved: false,
    themes: ['Light', 'Minimal'],
    colorSchemeId: 'sky-white',
    palettePreview: ['#DBEAFE', '#FFFFFF', '#0284C7', '#0F294A'],
    layoutType: 'Editorial Quote',
    sampleCaption: `Three quiet habits that transformed how our team works together:

1. Listen fully before rushing to optimize a solution.
2. Write context clearly so everyone starts on the same page.
3. Protect long-term trust instead of chasing quick noise.

Great teamwork rarely feels frantic — it feels calm and intentional.

#WorkExperience #TeamCulture #Leadership`,
  },
  // Cream & Beige designs
  {
    id: 'insp-cream-1',
    title: 'Field Notes Bookplate',
    category: 'Work Experiences',
    collections: ['Work Experiences', 'Creative', 'Minimal'],
    imageUrl: POST_DESIGN_IMAGES.creamBeigeEditorial,
    description: 'Warm linen cream and beige notebook spread featuring a stitched bookplate stamp and serif quote typography.',
    designStyle: 'Bookplate Spread',
    themeLabel: 'Cream & Beige',
    postCategory: 'Story',
    saved: false,
    themes: ['Light', 'Minimal'],
    colorSchemeId: 'cream-beige',
    palettePreview: ['#FBF6EE', '#EFE4D2', '#B45309', '#3B2F2F'],
    layoutType: 'Bookplate Spread',
    sampleCaption: `Honest stories stay with readers much longer than loud headlines.

When I started writing from simple notebook reflections instead of polished templates, conversations became noticeably more genuine.

Write calmly, and always leave private details out.

#Storytelling #WorkExperiences #Writing`,
  },
  {
    id: 'insp-cream-2',
    title: 'Calm Career Journal',
    category: 'Career Development',
    collections: ['Career Development', 'Minimal'],
    imageUrl: POST_DESIGN_IMAGES.creamBeigeJournal,
    description: 'Corner-bracket sand frame pairing a bold editorial cover headline with a three-point vertical career timeline.',
    designStyle: 'Journal Cover',
    themeLabel: 'Cream & Beige',
    postCategory: 'Tip',
    saved: false,
    themes: ['Light', 'Minimal'],
    colorSchemeId: 'cream-beige',
    palettePreview: ['#F3E8D8', '#FBF6EE', '#B45309', '#3B2F2F'],
    layoutType: 'Journal Cover',
    sampleCaption: `Slow down. Build depth.

Three quiet principles that kept my career moving in the right direction:
- Read deeply instead of chasing surface trends.
- Ship steady finished work every week.
- Stay curious enough to ask better questions.

#CareerDevelopment #Learning #Craft`,
  },
  // Sage Green & White designs
  {
    id: 'insp-pastel-1',
    title: 'Sage & Cream Reflection',
    category: 'Personal Achievements',
    collections: ['Personal Achievements', 'Pastel', 'Minimal'],
    imageUrl: POST_DESIGN_IMAGES.pastelSageCream,
    description: 'Warm cream arch centerpiece framed by soft sage and sunlit tones for calm, heartfelt reflection posts.',
    designStyle: 'Arch Frame',
    themeLabel: 'Sage Green & White',
    postCategory: 'Story',
    saved: false,
    themes: ['Light', 'Pastel', 'Minimal'],
    colorSchemeId: 'sage-cream',
    palettePreview: ['#ECFDF5', '#FFFBF5', '#0F766E', '#134E4A'],
    layoutType: 'Arch Frame',
    sampleCaption: `Progress does not have to be loud to be real.

Some of my proudest milestones this year happened quietly — clearer communication, steadier boundaries, and stronger follow-through.

Here is to celebrating the habits that last beyond a single sprint.

#Reflection #Growth #MindfulWork`,
  },
  {
    id: 'insp-sage-2',
    title: 'Sustainable Tech Nodes',
    category: 'Technology & Innovation',
    collections: ['Technology & Innovation', 'Minimal', 'Pastel'],
    imageUrl: POST_DESIGN_IMAGES.sageGreenClean,
    description: 'Clean white editorial layout paired with an organic sage green panel and minimalist line-art network constellation.',
    designStyle: 'Node Constellation',
    themeLabel: 'Sage Green & White',
    postCategory: 'Insight',
    saved: false,
    themes: ['Light', 'Minimal'],
    colorSchemeId: 'sage-white',
    palettePreview: ['#EDF5EE', '#FFFFFF', '#2D6A4F', '#1B4332'],
    layoutType: 'Node Constellation',
    sampleCaption: `Sustainable innovation rarely starts with more complexity.

It starts with clear architecture, thoughtful privacy defaults, and tools that stay dependable long after launch week.

What makes a product feel built to last?

#Technology #Innovation #ProductDesign`,
  },
  // Lavender & Pink designs
  {
    id: 'insp-pastel-2',
    title: 'Lavender & Pink Reminders',
    category: 'Pastel',
    collections: ['Pastel', 'Career Development'],
    imageUrl: POST_DESIGN_IMAGES.pastelLavenderBlush,
    description: 'Layered pastel ribbon card with clean numbered reminders on crisp white for career lessons and weekly tips.',
    designStyle: 'Numbered Stack',
    themeLabel: 'Lavender & Pink',
    postCategory: 'Tip',
    saved: false,
    themes: ['Light', 'Pastel'],
    colorSchemeId: 'lavender-pink',
    palettePreview: ['#F3E8FF', '#FCE7F3', '#7C3AED', '#4C1D95'],
    layoutType: 'Numbered Stack',
    sampleCaption: `Three small reminders I keep pinned above my desk:

1. Ask for early feedback before perfection slows you down.
2. Write down small wins every Friday while details are fresh.
3. Guard one quiet hour each morning for focused work.

Simple routines make ambitious goals much easier to carry.

#CareerTips #Productivity #Focus`,
  },
  {
    id: 'insp-lav-2',
    title: 'Polaroid Note to Self',
    category: 'Creative',
    collections: ['Creative', 'Pastel', 'Career Development'],
    imageUrl: POST_DESIGN_IMAGES.lavenderPinkNote,
    description: 'Playful offset polaroid frame against split lavender and blush pink panels for candid creator advice.',
    designStyle: 'Offset Polaroid',
    themeLabel: 'Lavender & Pink',
    postCategory: 'Tip',
    saved: false,
    themes: ['Light', 'Pastel'],
    colorSchemeId: 'lavender-pink',
    palettePreview: ['#F3E8FF', '#FCE7F3', '#DB2777', '#4C1D95'],
    layoutType: 'Offset Polaroid',
    sampleCaption: `You do not have to post every single day to build a meaningful presence.

One thoughtful reflection grounded in real experience resonates far more than five rushed updates.

Take the pause. Share when it matters.

#CreatorTips #CareerGrowth #LinkedIn`,
  },
  // Peach & Coral designs
  {
    id: 'insp-peach-1',
    title: 'Peach Sunburst Milestone',
    category: 'Personal Achievements',
    collections: ['Personal Achievements', 'Pastel', 'Creative'],
    imageUrl: POST_DESIGN_IMAGES.peachCoralCelebration,
    description: 'Warm peach-to-coral sunburst arcs framing a crisp white celebration card with a subtle geometric star emblem.',
    designStyle: 'Sunburst Frame',
    themeLabel: 'Peach & Coral',
    postCategory: 'Announcement',
    saved: false,
    themes: ['Light', 'Pastel'],
    colorSchemeId: 'peach-coral',
    palettePreview: ['#FFF1E6', '#FFFFFF', '#EA580C', '#7C2D12'],
    layoutType: 'Sunburst Frame',
    sampleCaption: `Taking a moment to appreciate a milestone worth celebrating.

Big goals are really just dozens of quiet decisions, late reviews, and supportive teammates cheering you on.

Thank you to everyone who played a part in getting here!

#Achievement #Gratitude #Milestone`,
  },
  {
    id: 'insp-peach-2',
    title: 'Async Ritual Conversation',
    category: 'Work Experiences',
    collections: ['Work Experiences', 'Pastel', 'Creative'],
    imageUrl: POST_DESIGN_IMAGES.peachCoralStory,
    description: 'Layered peach card pairing a candid story panel with a bold warm-espresso prompt inviting reader replies.',
    designStyle: 'Dual Prompt Card',
    themeLabel: 'Peach & Coral',
    postCategory: 'Story',
    saved: false,
    themes: ['Light', 'Pastel'],
    colorSchemeId: 'peach-coral',
    palettePreview: ['#FFF5EE', '#FFE4D6', '#EA580C', '#7C2D12'],
    layoutType: 'Dual Prompt Card',
    sampleCaption: `We traded two recurring status meetings for a short 5-minute async check-in.

Within a month, everyone gained back deep focus blocks — and our live calls became far more collaborative.

What small team ritual saved your week recently?

#WorkCulture #RemoteWork #Collaboration`,
  },
  {
    id: 'insp-pastel-3',
    title: 'Apricot & Sky Team Spotlight',
    category: 'Pastel',
    collections: ['Pastel', 'Work Experiences'],
    imageUrl: POST_DESIGN_IMAGES.pastelApricotSky,
    description: 'Soft apricot-to-sky wash with a clean white team appreciation strip designed to celebrate cross-functional wins.',
    designStyle: 'Team Strip',
    themeLabel: 'Peach & Coral',
    postCategory: 'Story',
    saved: false,
    themes: ['Light', 'Pastel'],
    colorSchemeId: 'apricot-sky',
    palettePreview: ['#FFF7ED', '#DBEAFE', '#EA580C', '#1E293B'],
    layoutType: 'Team Strip',
    sampleCaption: `Behind every milestone worth sharing is a team willing to review drafts, challenge assumptions, and lift each other up.

Huge appreciation to our design, engineering, product, and operations teammates for making every release feel collaborative.

Who is someone on your team who deserves a shout-out this week?

#Teamwork #Gratitude #WorkplaceCulture`,
  },
  // Soft Gradients & Creative designs
  {
    id: 'insp-grad-3',
    title: 'Aurora Glass Studio',
    category: 'Creative',
    collections: ['Creative', 'Pastel'],
    imageUrl: POST_DESIGN_IMAGES.creativeSoftGradient,
    description: 'Sky-to-lavender-to-blush soft gradient canvas featuring layered frosted cards and crisp sparkle geometry.',
    designStyle: 'Frosted Stack',
    themeLabel: 'Soft Gradients',
    postCategory: 'Insight',
    saved: false,
    themes: ['Light', 'Gradient', 'Pastel'],
    colorSchemeId: 'soft-gradient',
    palettePreview: ['#E0F2FE', '#F3E8FF', '#FCE7F3', '#4F46E5'],
    layoutType: 'Frosted Stack',
    sampleCaption: `Fresh ideas almost always start with playful curiosity.

Giving yourself room to test an imperfect sketch often unlocks the exact angle a polished brainstorm misses.

#Creativity #DesignThinking #Ideas`,
  },
  {
    id: 'insp-grad-1',
    title: 'Morning Azure Spotlight',
    category: 'Technology & Innovation',
    collections: ['Technology & Innovation', 'Creative'],
    imageUrl: POST_DESIGN_IMAGES.gradientMorningAzure,
    description: 'Smooth sky-to-periwinkle gradient layered with soft waves and floating product window cards for tech insights.',
    designStyle: 'Floating Stack',
    themeLabel: 'Soft Gradients',
    postCategory: 'Insight',
    saved: false,
    themes: ['Light', 'Gradient'],
    colorSchemeId: 'morning-gradient',
    palettePreview: ['#BAE6FD', '#FFFFFF', '#2563EB', '#0F294A'],
    layoutType: 'Floating Stack',
    sampleCaption: `The best product improvements rarely come from stacking on more features.

They come from trimming friction until complex work feels clear, predictable, and effortless to verify.

What is one thoughtful design detail you appreciate in tools you use daily?

#Innovation #ProductDesign #Technology`,
  },
  {
    id: 'insp-grad-2',
    title: 'Midnight Cobalt Keynote',
    category: 'Dark',
    collections: ['Dark', 'Professional Announcements', 'Creative'],
    imageUrl: POST_DESIGN_IMAGES.gradientDuskCobalt,
    description: 'Full-bleed deep navy-to-azure radial gradient slide with centered geometric rings for bold launch announcements.',
    designStyle: 'Keynote Slide',
    themeLabel: 'Soft Gradients',
    postCategory: 'Announcement',
    saved: false,
    themes: ['Dark', 'Gradient'],
    colorSchemeId: 'dusk-gradient',
    palettePreview: ['#060B1E', '#172554', '#38BDF8', '#FFFFFF'],
    layoutType: 'Keynote Slide',
    sampleCaption: `A big idea only lands when people immediately trust what they are reading.

As we roll out our next update, clarity and safety remain front and center — so every creator can share with confidence.

Excited to hear what you build next.

#Launch #ProductUpdate #Clarity`,
  },
  // Navy & White + Corporate + Minimal designs
  {
    id: 'insp-navy-1',
    title: 'Executive Memo Snapshot',
    category: 'Corporate',
    collections: ['Corporate', 'Business Updates'],
    imageUrl: POST_DESIGN_IMAGES.navyWhiteReport,
    description: 'Crisp deep-navy left sidebar paired with a pure white quarterly bar snapshot for leadership reflections and updates.',
    designStyle: 'Executive Sidebar',
    themeLabel: 'Navy & White',
    postCategory: 'Announcement',
    saved: false,
    themes: ['Light', 'Corporate'],
    colorSchemeId: 'navy-white',
    palettePreview: ['#0F294A', '#FFFFFF', '#38BDF8', '#0284C7'],
    layoutType: 'Executive Sidebar',
    sampleCaption: `Steady growth comes from investing in the fundamentals every single quarter.

Clear priorities, reliable delivery, and protecting user trust compound far longer than any short-term spike.

#BusinessUpdate #Leadership #Strategy`,
  },
  {
    id: 'insp-navy-2',
    title: 'Corner Geometric Role Card',
    category: 'Professional Announcements',
    collections: ['Professional Announcements', 'Corporate'],
    imageUrl: POST_DESIGN_IMAGES.navyWhiteAnnouncement,
    description: 'Balanced white announcement canvas accented by crisp deep-navy corner blocks and a centered geometric emblem.',
    designStyle: 'Geometric Frame',
    themeLabel: 'Navy & White',
    postCategory: 'Announcement',
    saved: false,
    themes: ['Light', 'Corporate', 'Minimal'],
    colorSchemeId: 'navy-white',
    palettePreview: ['#FFFFFF', '#0F294A', '#DBEAFE', '#0284C7'],
    layoutType: 'Geometric Frame',
    sampleCaption: `Excited to share that I am stepping into a new role focused on building thoughtful, trustworthy experiences.

Thank you to the colleagues and mentors who shaped the path here — looking forward to what we create next.

#NewRole #CareerUpdate #LinkedIn`,
  },
  {
    id: 'insp-corp-1',
    title: 'Executive Brief Header',
    category: 'Business Updates',
    collections: ['Business Updates', 'Corporate'],
    imageUrl: POST_DESIGN_IMAGES.corporateExecutiveBrief,
    description: 'Structured corporate navy header band paired with three crisp white pillar cards for quarterly updates and leadership notes.',
    designStyle: '3-Pillar Brief',
    themeLabel: 'Navy & White',
    postCategory: 'Announcement',
    saved: false,
    themes: ['Light', 'Corporate'],
    colorSchemeId: 'executive-navy',
    palettePreview: ['#F8FAFC', '#FFFFFF', '#0EA5E9', '#0F172A'],
    layoutType: '3-Pillar Brief',
    sampleCaption: `Looking ahead to next quarter, we are anchoring our roadmap on three clear pillars:

Focus — do fewer things with higher follow-through.
Quality — refine the fundamentals across every touchpoint.
Trust — communicate transparently and protect privacy.

Simple priorities help teams move fast in the same direction.

#Leadership #BusinessUpdate #Strategy`,
  },
  {
    id: 'insp-min-1',
    title: 'Swiss Grid Checklist',
    category: 'Minimal',
    collections: ['Minimal', 'Work Experiences', 'Career Development'],
    imageUrl: POST_DESIGN_IMAGES.minimalSwissChecklist,
    description: 'Ultra-clean pure white Swiss grid with crisp navy rules and a four-item pre-publish review checklist.',
    designStyle: 'Swiss Grid',
    themeLabel: 'Navy & White',
    postCategory: 'Tip',
    saved: false,
    themes: ['Light', 'Minimal'],
    colorSchemeId: 'swiss-ice',
    palettePreview: ['#FFFFFF', '#F1F5F9', '#0284C7', '#0F294A'],
    layoutType: 'Swiss Grid',
    sampleCaption: `My 60-second checklist before hitting publish on LinkedIn:

- State one clear idea upfront.
- Keep sentences short and human.
- Double-check for private numbers, emails, or internal details.
- Close by inviting a genuine conversation.

Save this for your next draft.

#WritingTips #DigitalSafety #LinkedIn`,
  },
  // Existing dark-themed photography designs (preserved)
  {
    id: 'insp-1',
    title: 'Keynote Stage & Atrium',
    category: 'Professional Announcements',
    collections: ['Professional Announcements', 'Dark', 'Corporate'],
    imageUrl: APP_IMAGES.galleryAnnouncement,
    description: 'Minimalist corporate atrium with cool blue uplighting for product launches and speaking announcements.',
    designStyle: 'Editorial Architecture',
    themeLabel: 'Midnight Black & Electric Blue',
    postCategory: 'Announcement',
    saved: true,
    themes: ['Dark', 'Corporate'],
    colorSchemeId: 'midnight-electric',
    palettePreview: ['#06090F', '#0C111C', '#2E7BFF', '#F8FAFC'],
    layoutType: 'Editorial Photo',
    sampleCaption: `Excited to share a milestone we have been working toward for months.

Today we are opening early access to our newest release — focused on making everyday workflows calmer, safer, and easier to review.

Thank you to everyone on the team who brought this from whiteboard sketches to launch day.

#Announcement #ProductLaunch #Teamwork`,
  },
  {
    id: 'insp-2',
    title: 'Ascending Milestone Blocks',
    category: 'Personal Achievements',
    collections: ['Personal Achievements', 'Dark', 'Minimal'],
    imageUrl: APP_IMAGES.galleryAchievement,
    description: 'Matte obsidian and dark titanium steps with subtle blue edge light, ideal for awards, promotions, or reflections.',
    designStyle: 'Minimalist Still Life',
    themeLabel: 'Midnight Black & Electric Blue',
    postCategory: 'Story',
    saved: true,
    themes: ['Dark', 'Minimal'],
    colorSchemeId: 'midnight-electric',
    palettePreview: ['#06090F', '#111827', '#2E7BFF', '#E2E8F0'],
    layoutType: 'Still Life Photo',
    sampleCaption: `One year ago, I set a quiet goal to step outside my comfort zone and share what I was learning publicly.

Progress rarely feels dramatic day to day — it compounds one consistent step at a time.

Grateful for the mentors, teammates, and thoughtful conversations along the way.

#Milestone #PersonalGrowth #Reflection`,
  },
  {
    id: 'insp-3',
    title: 'Collaborative Studio Session',
    category: 'Work Experiences',
    collections: ['Work Experiences', 'Dark', 'Corporate'],
    imageUrl: APP_IMAGES.galleryExperience,
    description: 'Authentic editorial shot of sketching ideas around a dark studio table — great for team lessons and culture posts.',
    designStyle: 'Documentary Studio',
    themeLabel: 'Midnight Black & Electric Blue',
    postCategory: 'Story',
    saved: false,
    themes: ['Dark', 'Corporate'],
    colorSchemeId: 'midnight-electric',
    palettePreview: ['#06090F', '#0C111C', '#2E7BFF', '#CBD5E1'],
    layoutType: 'Studio Photo',
    sampleCaption: `My favorite part of building products is still the messy notebook stage before a single screen is polished.

When everyone sketches their perspective on the same problem first, the sharpest ideas surface twice as fast.

What team ritual helps your group think most clearly?

#WorkCulture #Collaboration #DesignProcess`,
  },
  {
    id: 'insp-4',
    title: 'Optical Precision Macro',
    category: 'Technology & Innovation',
    collections: ['Technology & Innovation', 'Dark', 'Creative'],
    imageUrl: APP_IMAGES.galleryTechnology,
    description: 'Clean glass and dark anodized aluminum geometry with a focused electric blue light beam for tech and engineering insights.',
    designStyle: 'Macro Tech Editorial',
    themeLabel: 'Midnight Black & Electric Blue',
    postCategory: 'Insight',
    saved: true,
    themes: ['Dark', 'Gradient'],
    colorSchemeId: 'midnight-electric',
    palettePreview: ['#06090F', '#0F172A', '#2E7BFF', '#60A5FA'],
    layoutType: 'Macro Photo',
    sampleCaption: `Good engineering often looks invisible to the end user.

The hardest part of innovation is not adding ten more capabilities — it is refining the core system until it feels effortless, predictable, and trustworthy.

What tool has quietly earned a permanent spot in your daily stack?

#Technology #Innovation #Engineering`,
  },
  {
    id: 'insp-5',
    title: 'Twilight Skyline Architecture',
    category: 'Business Updates',
    collections: ['Business Updates', 'Dark', 'Corporate'],
    imageUrl: APP_IMAGES.galleryBusiness,
    description: 'Modern glass skyline at blue twilight — suited for quarterly reflections, partnerships, and leadership notes.',
    designStyle: 'Executive Twilight',
    themeLabel: 'Midnight Black & Electric Blue',
    postCategory: 'Announcement',
    saved: false,
    themes: ['Dark', 'Corporate'],
    colorSchemeId: 'midnight-electric',
    palettePreview: ['#06090F', '#111827', '#3B82F6', '#F8FAFC'],
    layoutType: 'Executive Photo',
    sampleCaption: `Wrapping up the quarter with a clear reminder: sustainable momentum beats short-term noise.

We focused on listening closely to customer feedback, protecting trust, and improving the fundamentals that matter most long term.

Here is to an intentional, steady next chapter.

#BusinessStrategy #Leadership #Growth`,
  },
  {
    id: 'insp-6',
    title: 'Focused Career Desk',
    category: 'Career Development',
    collections: ['Career Development', 'Dark', 'Minimal'],
    imageUrl: APP_IMAGES.galleryCareer,
    description: 'Balanced dark flat-lay with journal, pen, glasses, and ambient blue desk lamp for career advice and mentorship posts.',
    designStyle: 'Flat-Lay Editorial',
    themeLabel: 'Midnight Black & Electric Blue',
    postCategory: 'Tip',
    saved: false,
    themes: ['Dark', 'Minimal'],
    colorSchemeId: 'midnight-electric',
    palettePreview: ['#06090F', '#0C111C', '#2E7BFF', '#94A3B8'],
    layoutType: 'Flat-Lay Photo',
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
