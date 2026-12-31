/**
 * Generates crisp 1200x675 (16:9) LinkedIn post design graphics as SVG data URIs.
 * Each design uses a distinct layout and palette so they work seamlessly inside
 * both the Images & Inspiration gallery and the Create Post image preview.
 */

const SANS = `'Plus Jakarta Sans', 'Segoe UI', system-ui, -apple-system, sans-serif`;
const SERIF = `Georgia, 'Times New Roman', serif`;

function svgToDataUri(svg: string): string {
  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg.trim())}`;
}

/** 1. Sky Blue & White — Horizon Split Announcement (asymmetric 55/45 split banner) */
const skyHorizonAnnouncement = svgToDataUri(`
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 675" width="1200" height="675">
  <defs>
    <linearGradient id="skyBg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#E0F2FE"/>
      <stop offset="100%" stop-color="#BAE6FD"/>
    </linearGradient>
    <pattern id="grid" width="36" height="36" patternUnits="userSpaceOnUse">
      <path d="M 36 0 L 0 0 0 36" fill="none" stroke="#0284C7" stroke-opacity="0.11" stroke-width="1"/>
    </pattern>
  </defs>
  <rect width="1200" height="675" fill="url(#skyBg)"/>
  <rect x="660" width="540" height="675" fill="url(#grid)"/>
  <!-- Architectural concentric arcs on right -->
  <circle cx="960" cy="340" r="240" fill="none" stroke="#0284C7" stroke-opacity="0.22" stroke-width="2"/>
  <circle cx="960" cy="340" r="175" fill="#FFFFFF" fill-opacity="0.55" stroke="#38BDF8" stroke-width="1.5"/>
  <circle cx="960" cy="340" r="108" fill="#0F294A"/>
  <text x="960" y="330" text-anchor="middle" font-family="${SANS}" font-size="18" font-weight="600" letter-spacing="3" fill="#BAE6FD">NEXT</text>
  <text x="960" y="370" text-anchor="middle" font-family="${SANS}" font-size="36" font-weight="700" fill="#FFFFFF">2027</text>
  <!-- Crisp angled white foreground panel -->
  <polygon points="0,0 715,0 645,675 0,675" fill="#FFFFFF"/>
  <rect x="78" y="88" width="56" height="5" rx="2.5" fill="#0284C7"/>
  <text x="78" y="136" font-family="${SANS}" font-size="18" font-weight="700" letter-spacing="3.2" fill="#0284C7">OFFICIAL ANNOUNCEMENT</text>
  <text x="78" y="246" font-family="${SANS}" font-size="58" font-weight="800" fill="#0F294A">A New Chapter</text>
  <text x="78" y="316" font-family="${SANS}" font-size="58" font-weight="800" fill="#0F294A">Begins Today.</text>
  <text x="78" y="388" font-family="${SANS}" font-size="25" font-weight="400" fill="#475569">Focused on calm collaboration, purposeful</text>
  <text x="78" y="424" font-family="${SANS}" font-size="25" font-weight="400" fill="#475569">work, and measurable impact together.</text>
  <line x1="78" y1="510" x2="520" y2="510" stroke="#BFDBFE" stroke-width="1.5"/>
  <text x="78" y="556" font-family="${SANS}" font-size="18" font-weight="600" fill="#0F294A">Shared on LinkedIn</text>
  <text x="292" y="556" font-family="${SANS}" font-size="18" fill="#64748B">·</text>
  <text x="314" y="556" font-family="${SANS}" font-size="18" font-weight="500" fill="#0284C7">Sky Blue &amp; White</text>
</svg>
`);

/** 2. Sky Blue & White — Clear Milestone Frame (centered framed certificate/achievement card) */
const skyMilestoneFrame = svgToDataUri(`
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 675" width="1200" height="675">
  <rect width="1200" height="675" fill="#E6F4FE"/>
  <!-- Subtle corner sky accents -->
  <circle cx="105" cy="95" r="140" fill="#BAE6FD" fill-opacity="0.65"/>
  <circle cx="1115" cy="590" r="170" fill="#BAE6FD" fill-opacity="0.55"/>
  <!-- Soft shadow + crisp white inner frame -->
  <rect x="92" y="76" width="1024" height="532" rx="28" fill="#0284C7" fill-opacity="0.08"/>
  <rect x="84" y="68" width="1024" height="532" rx="28" fill="#FFFFFF" stroke="#BFDBFE" stroke-width="2"/>
  <rect x="108" y="92" width="976" height="484" rx="18" fill="none" stroke="#E0F2FE" stroke-width="2"/>
  <!-- Corner accent dots -->
  <circle cx="136" cy="120" r="5" fill="#38BDF8"/>
  <circle cx="1056" cy="120" r="5" fill="#38BDF8"/>
  <circle cx="136" cy="548" r="5" fill="#38BDF8"/>
  <circle cx="1056" cy="548" r="5" fill="#38BDF8"/>
  <!-- Centered achievement composition -->
  <text x="596" y="180" text-anchor="middle" font-family="${SANS}" font-size="18" font-weight="700" letter-spacing="4" fill="#0284C7">PERSONAL MILESTONE</text>
  <line x1="516" y1="206" x2="676" y2="206" stroke="#7DD3FC" stroke-width="2"/>
  <text x="596" y="330" text-anchor="middle" font-family="${SERIF}" font-size="112" font-weight="700" fill="#0F294A">01 &#8594; 12</text>
  <text x="596" y="400" text-anchor="middle" font-family="${SANS}" font-size="32" font-weight="600" fill="#1E3A5F">Months of Consistent Learning</text>
  <text x="596" y="452" text-anchor="middle" font-family="${SANS}" font-size="22" fill="#475569">Small daily progress compounds into meaningful growth.</text>
  <line x1="396" y1="502" x2="796" y2="502" stroke="#E0F2FE" stroke-width="2"/>
  <text x="596" y="538" text-anchor="middle" font-family="${SANS}" font-size="17" font-weight="600" letter-spacing="1.5" fill="#0284C7">GRATEFUL FOR THE JOURNEY</text>
</svg>
`);

/** 3. Sky Blue & White — Career Journey Timeline (3 stepped cards connected by navy rail) */
const skyCareerTimeline = svgToDataUri(`
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 675" width="1200" height="675">
  <rect width="1200" height="675" fill="#F0F9FF"/>
  <!-- Top sky accent bar -->
  <rect width="1200" height="14" fill="#0284C7"/>
  <!-- Header -->
  <text x="84" y="106" font-family="${SANS}" font-size="18" font-weight="700" letter-spacing="3.2" fill="#0284C7">CAREER UPDATE</text>
  <text x="84" y="168" font-family="${SANS}" font-size="50" font-weight="800" fill="#0F294A">Lessons From the Journey</text>
  <!-- Timeline connector line -->
  <line x1="220" y1="268" x2="980" y2="268" stroke="#0F294A" stroke-width="3" stroke-dasharray="10 8" stroke-opacity="0.35"/>
  <!-- Step 1 -->
  <circle cx="226" cy="268" r="24" fill="#0284C7"/>
  <text x="226" y="275" text-anchor="middle" font-family="${SANS}" font-size="19" font-weight="700" fill="#FFFFFF">01</text>
  <rect x="84" y="322" width="320" height="252" rx="22" fill="#FFFFFF" stroke="#BFDBFE" stroke-width="2"/>
  <rect x="114" y="356" width="44" height="6" rx="3" fill="#7DD3FC"/>
  <text x="114" y="408" font-family="${SANS}" font-size="30" font-weight="700" fill="#0F294A">Learn</text>
  <text x="114" y="452" font-family="${SANS}" font-size="20" fill="#475569">Stay curious enough to</text>
  <text x="114" y="482" font-family="${SANS}" font-size="20" fill="#475569">ask simple questions</text>
  <text x="114" y="512" font-family="${SANS}" font-size="20" fill="#475569">and absorb feedback.</text>
  <!-- Step 2 (elevated) -->
  <circle cx="600" cy="268" r="24" fill="#0F294A"/>
  <text x="600" y="275" text-anchor="middle" font-family="${SANS}" font-size="19" font-weight="700" fill="#FFFFFF">02</text>
  <rect x="440" y="302" width="320" height="272" rx="22" fill="#0F294A"/>
  <rect x="470" y="338" width="44" height="6" rx="3" fill="#38BDF8"/>
  <text x="470" y="392" font-family="${SANS}" font-size="30" font-weight="700" fill="#FFFFFF">Build</text>
  <text x="470" y="436" font-family="${SANS}" font-size="20" fill="#E0F2FE">Turn notes into real</text>
  <text x="470" y="466" font-family="${SANS}" font-size="20" fill="#E0F2FE">projects and share</text>
  <text x="470" y="496" font-family="${SANS}" font-size="20" fill="#E0F2FE">outcomes with clarity.</text>
  <text x="470" y="544" font-family="${SANS}" font-size="15" font-weight="600" letter-spacing="2" fill="#7DD3FC">CURRENT FOCUS</text>
  <!-- Step 3 -->
  <circle cx="974" cy="268" r="24" fill="#0284C7"/>
  <text x="974" y="275" text-anchor="middle" font-family="${SANS}" font-size="19" font-weight="700" fill="#FFFFFF">03</text>
  <rect x="796" y="322" width="320" height="252" rx="22" fill="#FFFFFF" stroke="#BFDBFE" stroke-width="2"/>
  <rect x="826" y="356" width="44" height="6" rx="3" fill="#7DD3FC"/>
  <text x="826" y="408" font-family="${SANS}" font-size="30" font-weight="700" fill="#0F294A">Share</text>
  <text x="826" y="452" font-family="${SANS}" font-size="20" fill="#475569">Help the next person</text>
  <text x="826" y="482" font-family="${SANS}" font-size="20" fill="#475569">move faster with</text>
  <text x="826" y="512" font-family="${SANS}" font-size="20" fill="#475569">honest reflections.</text>
</svg>
`);

/** 4. Sky Blue & White — Studio Notes Editorial (floating quote panel + structured index) */
const skyEditorialQuote = svgToDataUri(`
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 675" width="1200" height="675">
  <rect width="1200" height="675" fill="#DBEAFE"/>
  <!-- Soft diagonal decorative band -->
  <rect x="-80" y="470" width="1360" height="280" fill="#E0F2FE" transform="rotate(-4 600 600)"/>
  <!-- Left large white editorial quote card -->
  <rect x="72" y="76" width="668" height="524" rx="26" fill="#FFFFFF" stroke="#BFDBFE" stroke-width="1.5"/>
  <text x="116" y="198" font-family="${SERIF}" font-size="152" font-weight="700" fill="#BAE6FD">&#8220;</text>
  <text x="120" y="274" font-family="${SERIF}" font-size="40" font-weight="700" fill="#0F294A">Great teamwork feels</text>
  <text x="120" y="330" font-family="${SERIF}" font-size="40" font-weight="700" fill="#0F294A">calm, transparent, and</text>
  <text x="120" y="386" font-family="${SERIF}" font-size="40" font-weight="700" fill="#0284C7">deeply intentional.</text>
  <line x1="120" y1="454" x2="290" y2="454" stroke="#0F294A" stroke-width="3"/>
  <text x="120" y="502" font-family="${SANS}" font-size="21" font-weight="700" fill="#0F294A">Work Experience Reflection</text>
  <text x="120" y="534" font-family="${SANS}" font-size="18" fill="#64748B">Notes on culture, pacing, and shared trust</text>
  <!-- Right stacked navy/sky summary column -->
  <rect x="782" y="76" width="346" height="156" rx="20" fill="#0F294A"/>
  <text x="814" y="124" font-family="${SANS}" font-size="15" font-weight="700" letter-spacing="2.5" fill="#7DD3FC">TAKEAWAY 01</text>
  <text x="814" y="168" font-family="${SANS}" font-size="24" font-weight="700" fill="#FFFFFF">Listen before</text>
  <text x="814" y="199" font-family="${SANS}" font-size="24" font-weight="700" fill="#FFFFFF">optimizing.</text>

  <rect x="782" y="260" width="346" height="156" rx="20" fill="#FFFFFF" stroke="#93C5FD" stroke-width="1.5"/>
  <text x="814" y="308" font-family="${SANS}" font-size="15" font-weight="700" letter-spacing="2.5" fill="#0284C7">TAKEAWAY 02</text>
  <text x="814" y="352" font-family="${SANS}" font-size="24" font-weight="700" fill="#0F294A">Write context</text>
  <text x="814" y="383" font-family="${SANS}" font-size="24" font-weight="700" fill="#0F294A">everyone can read.</text>

  <rect x="782" y="444" width="346" height="156" rx="20" fill="#0284C7"/>
  <text x="814" y="492" font-family="${SANS}" font-size="15" font-weight="700" letter-spacing="2.5" fill="#E0F2FE">TAKEAWAY 03</text>
  <text x="814" y="536" font-family="${SANS}" font-size="24" font-weight="700" fill="#FFFFFF">Protect trust</text>
  <text x="814" y="567" font-family="${SANS}" font-size="24" font-weight="700" fill="#FFFFFF">over quick noise.</text>
</svg>
`);

/** 5. Pastel — Sage & Cream Reflection (organic arch frame + calm composition) */
const pastelSageCream = svgToDataUri(`
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 675" width="1200" height="675">
  <rect width="1200" height="675" fill="#ECFDF5"/>
  <!-- Soft pastel botanical circles -->
  <circle cx="1010" cy="140" r="210" fill="#D1FAE5"/>
  <circle cx="1040" cy="540" r="165" fill="#FEF3C7" fill-opacity="0.9"/>
  <circle cx="120" cy="560" r="140" fill="#A7F3D0" fill-opacity="0.5"/>
  <!-- Arch centerpiece on right -->
  <path d="M 760 675 L 760 300 A 180 180 0 0 1 1120 300 L 1120 675 Z" fill="#FFFBF5" stroke="#A7F3D0" stroke-width="2"/>
  <circle cx="940" cy="296" r="76" fill="#0F766E" fill-opacity="0.12"/>
  <circle cx="940" cy="296" r="42" fill="#0F766E"/>
  <path d="M 852 462 L 1028 462" stroke="#0F766E" stroke-width="2" stroke-opacity="0.35"/>
  <text x="940" y="514" text-anchor="middle" font-family="${SERIF}" font-size="24" fill="#134E4A">Quiet Growth</text>
  <text x="940" y="548" text-anchor="middle" font-family="${SANS}" font-size="16" letter-spacing="2" fill="#0F766E">2026 EDITION</text>
  <!-- Left clean editorial copy -->
  <text x="96" y="168" font-family="${SANS}" font-size="17" font-weight="700" letter-spacing="3" fill="#0F766E">MINDFUL MILESTONE</text>
  <text x="96" y="256" font-family="${SERIF}" font-size="56" font-weight="700" fill="#134E4A">Progress does not</text>
  <text x="96" y="326" font-family="${SERIF}" font-size="56" font-weight="700" fill="#134E4A">have to be loud</text>
  <text x="96" y="396" font-family="${SERIF}" font-size="56" font-weight="700" fill="#0F766E">to be real.</text>
  <rect x="96" y="446" width="90" height="4" rx="2" fill="#F59E0B" fill-opacity="0.7"/>
  <text x="96" y="502" font-family="${SANS}" font-size="23" fill="#3F5F5B">Celebrating steady effort, thoughtful habits,</text>
  <text x="96" y="536" font-family="${SANS}" font-size="23" fill="#3F5F5B">and lessons that last beyond one sprint.</text>
</svg>
`);

/** 6. Pastel — Lavender & Blush Insight (overlapping ribbon + numbered index card) */
const pastelLavenderBlush = svgToDataUri(`
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 675" width="1200" height="675">
  <defs>
    <linearGradient id="lavBg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#F3E8FF"/>
      <stop offset="55%" stop-color="#FAF5FF"/>
      <stop offset="100%" stop-color="#FFE4E6"/>
    </linearGradient>
  </defs>
  <rect width="1200" height="675" fill="url(#lavBg)"/>
  <!-- Soft diagonal pastel ribbon -->
  <rect x="-120" y="210" width="1440" height="190" fill="#E9D5FF" fill-opacity="0.45" transform="rotate(-10 600 320)"/>
  <!-- Slightly rotated background card -->
  <rect x="132" y="96" width="936" height="492" rx="28" fill="#DDD6FE" transform="rotate(-2 600 342)"/>
  <!-- Crisp foreground card -->
  <rect x="132" y="90" width="936" height="492" rx="28" fill="#FFFFFF" stroke="#E9D5FF" stroke-width="2"/>
  <text x="190" y="162" font-family="${SANS}" font-size="16" font-weight="700" letter-spacing="3" fill="#7C3AED">CAREER NOTES · 3 QUICK REMINDERS</text>
  <text x="190" y="220" font-family="${SANS}" font-size="42" font-weight="800" fill="#312E81">How I Stay Grounded While Growing</text>
  <!-- 3 numbered rows -->
  <line x1="190" y1="262" x2="1010" y2="262" stroke="#F3E8FF" stroke-width="2"/>
  <rect x="190" y="294" width="54" height="54" rx="14" fill="#F3E8FF"/>
  <text x="217" y="329" text-anchor="middle" font-family="${SANS}" font-size="22" font-weight="800" fill="#7C3AED">1</text>
  <text x="272" y="319" font-family="${SANS}" font-size="25" font-weight="700" fill="#312E81">Ask for early, honest feedback</text>
  <text x="272" y="349" font-family="${SANS}" font-size="19" fill="#64748B">Share rough drafts before perfection steals momentum.</text>

  <rect x="190" y="384" width="54" height="54" rx="14" fill="#FFE4E6"/>
  <text x="217" y="419" text-anchor="middle" font-family="${SANS}" font-size="22" font-weight="800" fill="#BE123C">2</text>
  <text x="272" y="409" font-family="${SANS}" font-size="25" font-weight="700" fill="#312E81">Document small wins every Friday</text>
  <text x="272" y="439" font-family="${SANS}" font-size="19" fill="#64748B">Future you will appreciate clear notes during reviews.</text>

  <rect x="190" y="474" width="54" height="54" rx="14" fill="#E0E7FF"/>
  <text x="217" y="509" text-anchor="middle" font-family="${SANS}" font-size="22" font-weight="800" fill="#3730A3">3</text>
  <text x="272" y="499" font-family="${SANS}" font-size="25" font-weight="700" fill="#312E81">Protect focus for deep creative work</text>
  <text x="272" y="529" font-family="${SANS}" font-size="19" fill="#64748B">One quiet hour beats a scattered afternoon.</text>
</svg>
`);

/** 7. Pastel — Apricot & Sky Team Spotlight (warm horizon + clean community strip) */
const pastelApricotSky = svgToDataUri(`
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 675" width="1200" height="675">
  <defs>
    <linearGradient id="apBg" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0%" stop-color="#FFF7ED"/>
      <stop offset="60%" stop-color="#FFEDD5" stop-opacity="0.45"/>
      <stop offset="100%" stop-color="#DBEAFE"/>
    </linearGradient>
  </defs>
  <rect width="1200" height="675" fill="url(#apBg)"/>
  <!-- Soft floating pills/bubbles decorative -->
  <circle cx="960" cy="180" r="110" fill="#BFDBFE" fill-opacity="0.55"/>
  <circle cx="1040" cy="490" r="145" fill="#FED7AA" fill-opacity="0.5"/>
  <!-- Top eyebrow -->
  <rect x="86" y="88" width="10" height="36" rx="5" fill="#EA580C"/>
  <text x="112" y="113" font-family="${SANS}" font-size="18" font-weight="700" letter-spacing="3" fill="#9A3412">TEAM SPOTLIGHT</text>
  <!-- Main headline -->
  <text x="86" y="218" font-family="${SANS}" font-size="56" font-weight="800" fill="#1E293B">Built Together,</text>
  <text x="86" y="286" font-family="${SANS}" font-size="56" font-weight="800" fill="#1D4ED8">Shared With Pride.</text>
  <text x="86" y="348" font-family="${SANS}" font-size="24" fill="#475569">Behind every clear milestone is a team that</text>
  <text x="86" y="384" font-family="${SANS}" font-size="24" fill="#475569">shows up with empathy, rigor, and generosity.</text>
  <!-- Bottom team appreciation row card -->
  <rect x="86" y="452" width="1028" height="142" rx="24" fill="#FFFFFF" stroke="#FED7AA" stroke-width="2"/>
  <circle cx="164" cy="523" r="34" fill="#DBEAFE"/>
  <text x="164" y="531" text-anchor="middle" font-family="${SANS}" font-size="22" font-weight="700" fill="#1D4ED8">PD</text>
  <circle cx="222" cy="523" r="34" fill="#FFEDD5" stroke="#FFFFFF" stroke-width="4"/>
  <text x="222" y="531" text-anchor="middle" font-family="${SANS}" font-size="22" font-weight="700" fill="#C2410C">EN</text>
  <circle cx="280" cy="523" r="34" fill="#E0E7FF" stroke="#FFFFFF" stroke-width="4"/>
  <text x="280" y="531" text-anchor="middle" font-family="${SANS}" font-size="22" font-weight="700" fill="#3730A3">OP</text>
  <circle cx="338" cy="523" r="34" fill="#DCFCE7" stroke="#FFFFFF" stroke-width="4"/>
  <text x="338" y="531" text-anchor="middle" font-family="${SANS}" font-size="22" font-weight="700" fill="#15803D">+</text>
  <text x="412" y="514" font-family="${SANS}" font-size="26" font-weight="700" fill="#1E293B">Thank you to every teammate</text>
  <text x="412" y="548" font-family="${SANS}" font-size="20" fill="#64748B">Design · Engineering · Product · Operations</text>
</svg>
`);

/** 8. Light Gradient — Morning Azure Spotlight (smooth gradient + floating window stack) */
const gradientMorningAzure = svgToDataUri(`
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 675" width="1200" height="675">
  <defs>
    <linearGradient id="morn" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#BAE6FD"/>
      <stop offset="48%" stop-color="#E0F2FE"/>
      <stop offset="100%" stop-color="#DDD6FE"/>
    </linearGradient>
    <linearGradient id="pill" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0%" stop-color="#0284C7"/>
      <stop offset="100%" stop-color="#2563EB"/>
    </linearGradient>
  </defs>
  <rect width="1200" height="675" fill="url(#morn)"/>
  <!-- Soft wave curves -->
  <path d="M0,515 Q310,410 640,510 T1200,445 L1200,675 L0,675 Z" fill="#FFFFFF" fill-opacity="0.48"/>
  <path d="M0,575 Q340,505 700,590 T1200,520 L1200,675 L0,675 Z" fill="#FFFFFF" fill-opacity="0.68"/>
  <!-- Left crisp typography -->
  <rect x="82" y="138" width="126" height="6" rx="3" fill="url(#pill)"/>
  <text x="82" y="190" font-family="${SANS}" font-size="18" font-weight="700" letter-spacing="3.2" fill="#1D4ED8">TECH &amp; INNOVATION</text>
  <text x="82" y="276" font-family="${SANS}" font-size="56" font-weight="800" fill="#0F294A">Simpler Systems</text>
  <text x="82" y="344" font-family="${SANS}" font-size="56" font-weight="800" fill="#0F294A">Scale Further.</text>
  <text x="82" y="408" font-family="${SANS}" font-size="24" fill="#334155">Good product engineering removes</text>
  <text x="82" y="444" font-family="${SANS}" font-size="24" fill="#334155">complexity instead of adding noise.</text>
  <!-- Right floating window mockups -->
  <rect x="708" y="116" width="406" height="304" rx="22" fill="#FFFFFF" fill-opacity="0.65" stroke="#FFFFFF" stroke-width="2" transform="rotate(4 910 268)"/>
  <rect x="676" y="144" width="424" height="328" rx="22" fill="#FFFFFF" stroke="#BAE6FD" stroke-width="2"/>
  <circle cx="712" cy="178" r="7" fill="#BAE6FD"/>
  <circle cx="736" cy="178" r="7" fill="#93C5FD"/>
  <circle cx="760" cy="178" r="7" fill="#60A5FA"/>
  <line x1="676" y1="204" x2="1100" y2="204" stroke="#E0F2FE" stroke-width="2"/>
  <!-- Abstract clean UI bars inside window -->
  <rect x="712" y="236" width="170" height="18" rx="9" fill="#0F294A"/>
  <rect x="712" y="270" width="290" height="12" rx="6" fill="#CBD5E1"/>
  <rect x="712" y="294" width="240" height="12" rx="6" fill="#E2E8F0"/>
  <rect x="712" y="338" width="166" height="96" rx="14" fill="#E0F2FE"/>
  <rect x="734" y="366" width="70" height="12" rx="6" fill="#0284C7"/>
  <rect x="734" y="392" width="114" height="22" rx="11" fill="#0F294A"/>
  <rect x="898" y="338" width="166" height="96" rx="14" fill="#EEF2FF"/>
  <rect x="920" y="366" width="76" height="12" rx="6" fill="#4F46E5"/>
  <rect x="920" y="392" width="100" height="22" rx="11" fill="#2563EB"/>
</svg>
`);

/** 9. Dark Gradient — Midnight Cobalt Keynote Slide */
const gradientDuskCobalt = svgToDataUri(`
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 675" width="1200" height="675">
  <defs>
    <linearGradient id="dusk" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#060B1E"/>
      <stop offset="52%" stop-color="#172554"/>
      <stop offset="100%" stop-color="#0284C7"/>
    </linearGradient>
    <radialGradient id="orb" cx="0.5" cy="0.5" r="0.5">
      <stop offset="0%" stop-color="#38BDF8" stop-opacity="0.48"/>
      <stop offset="100%" stop-color="#38BDF8" stop-opacity="0"/>
    </radialGradient>
  </defs>
  <rect width="1200" height="675" fill="url(#dusk)"/>
  <circle cx="600" cy="340" r="360" fill="url(#orb)"/>
  <circle cx="600" cy="340" r="245" fill="none" stroke="#BAE6FD" stroke-opacity="0.18" stroke-width="1.5"/>
  <circle cx="600" cy="340" r="315" fill="none" stroke="#BAE6FD" stroke-opacity="0.1" stroke-width="1.5"/>
  <!-- Centered keynote headline -->
  <text x="600" y="218" text-anchor="middle" font-family="${SANS}" font-size="18" font-weight="700" letter-spacing="4.5" fill="#7DD3FC">KEYNOTE · LAUNCH NOTE</text>
  <line x1="510" y1="248" x2="690" y2="248" stroke="#38BDF8" stroke-width="2.5"/>
  <text x="600" y="346" text-anchor="middle" font-family="${SANS}" font-size="70" font-weight="800" fill="#FFFFFF">Clarity Wins</text>
  <text x="600" y="424" text-anchor="middle" font-family="${SANS}" font-size="70" font-weight="800" fill="#BAE6FD">Every Launch.</text>
  <text x="600" y="492" text-anchor="middle" font-family="${SANS}" font-size="24" fill="#E0F2FE">Share bold ideas without losing sight of trust.</text>
</svg>
`);

/** 10. Corporate — Executive Brief Header (navy top band + 3 crisp pillar cards) */
const corporateExecutiveBrief = svgToDataUri(`
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 675" width="1200" height="675">
  <rect width="1200" height="675" fill="#F8FAFC"/>
  <!-- Crisp deep navy header band -->
  <rect width="1200" height="252" fill="#0F172A"/>
  <rect y="246" width="1200" height="6" fill="#0EA5E9"/>
  <text x="84" y="88" font-family="${SANS}" font-size="17" font-weight="700" letter-spacing="3.5" fill="#7DD3FC">EXECUTIVE BRIEF · BUSINESS UPDATE</text>
  <text x="84" y="160" font-family="${SANS}" font-size="52" font-weight="800" fill="#FFFFFF">Three Priorities for Next Quarter</text>
  <text x="84" y="206" font-family="${SANS}" font-size="22" fill="#CBD5E1">Measured execution rooted in customer trust and long-term value.</text>
  <!-- 3 balanced corporate cards -->
  <rect x="84" y="308" width="322" height="248" rx="16" fill="#FFFFFF" stroke="#CBD5E1" stroke-width="1.5"/>
  <rect x="84" y="308" width="322" height="6" rx="3" fill="#0F294A"/>
  <text x="114" y="366" font-family="${SANS}" font-size="16" font-weight="700" letter-spacing="2.2" fill="#0284C7">PILLAR 01</text>
  <text x="114" y="422" font-family="${SANS}" font-size="32" font-weight="800" fill="#0F172A">Focus</text>
  <text x="114" y="468" font-family="${SANS}" font-size="20" fill="#475569">Commit to fewer goals</text>
  <text x="114" y="498" font-family="${SANS}" font-size="20" fill="#475569">and finish them well.</text>

  <rect x="439" y="308" width="322" height="248" rx="16" fill="#FFFFFF" stroke="#CBD5E1" stroke-width="1.5"/>
  <rect x="439" y="308" width="322" height="6" rx="3" fill="#0EA5E9"/>
  <text x="469" y="366" font-family="${SANS}" font-size="16" font-weight="700" letter-spacing="2.2" fill="#0284C7">PILLAR 02</text>
  <text x="469" y="422" font-family="${SANS}" font-size="32" font-weight="800" fill="#0F172A">Quality</text>
  <text x="469" y="468" font-family="${SANS}" font-size="20" fill="#475569">Raise craft standards</text>
  <text x="469" y="498" font-family="${SANS}" font-size="20" fill="#475569">across every touchpoint.</text>

  <rect x="794" y="308" width="322" height="248" rx="16" fill="#FFFFFF" stroke="#CBD5E1" stroke-width="1.5"/>
  <rect x="794" y="308" width="322" height="6" rx="3" fill="#0F294A"/>
  <text x="824" y="366" font-family="${SANS}" font-size="16" font-weight="700" letter-spacing="2.2" fill="#0284C7">PILLAR 03</text>
  <text x="824" y="422" font-family="${SANS}" font-size="32" font-weight="800" fill="#0F172A">Trust</text>
  <text x="824" y="468" font-family="${SANS}" font-size="20" fill="#475569">Communicate clearly</text>
  <text x="824" y="498" font-family="${SANS}" font-size="20" fill="#475569">and protect privacy.</text>

  <!-- Subtle bottom rule -->
  <line x1="84" y1="608" x2="1116" y2="608" stroke="#CBD5E1" stroke-width="1.5"/>
  <text x="84" y="640" font-family="${SANS}" font-size="16" font-weight="600" fill="#64748B">POSTLY CORPORATE EDITION</text>
  <text x="1116" y="640" text-anchor="end" font-family="${SANS}" font-size="16" fill="#0284C7">Executive Summary</text>
</svg>
`);

/** 11. Minimal — Swiss Grid Checklist (ultra-clean gallery white + fine rules) */
const minimalSwissChecklist = svgToDataUri(`
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 675" width="1200" height="675">
  <rect width="1200" height="675" fill="#FFFFFF"/>
  <!-- Outer Swiss grid border -->
  <rect x="64" y="56" width="1072" height="563" fill="none" stroke="#0F294A" stroke-width="2"/>
  <line x1="468" y1="56" x2="468" y2="619" stroke="#0F294A" stroke-width="2"/>
  <!-- Left column minimal typographic block -->
  <rect x="64" y="56" width="404" height="14" fill="#0284C7"/>
  <text x="108" y="142" font-family="${SANS}" font-size="16" font-weight="700" letter-spacing="3.5" fill="#0284C7">CHECKLIST</text>
  <text x="108" y="246" font-family="${SANS}" font-size="56" font-weight="800" fill="#0F294A">Before</text>
  <text x="108" y="310" font-family="${SANS}" font-size="56" font-weight="800" fill="#0F294A">You Hit</text>
  <text x="108" y="374" font-family="${SANS}" font-size="56" font-weight="800" fill="#0284C7">Publish.</text>
  <line x1="108" y1="432" x2="220" y2="432" stroke="#0F294A" stroke-width="3"/>
  <text x="108" y="486" font-family="${SANS}" font-size="21" fill="#475569">Four quiet checks for</text>
  <text x="108" y="518" font-family="${SANS}" font-size="21" fill="#475569">sharper, safer writing.</text>
  <!-- Right column ruled checklist rows -->
  <rect x="469" y="57" width="666" height="140" fill="#F8FAFC"/>
  <line x1="468" y1="197" x2="1136" y2="197" stroke="#CBD5E1" stroke-width="1.5"/>
  <line x1="468" y1="338" x2="1136" y2="338" stroke="#CBD5E1" stroke-width="1.5"/>
  <line x1="468" y1="479" x2="1136" y2="479" stroke="#CBD5E1" stroke-width="1.5"/>

  <rect x="520" y="109" width="32" height="32" fill="#0284C7"/>
  <path d="M528,125 L534,131 L544,119" fill="none" stroke="#FFFFFF" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/>
  <text x="582" y="135" font-family="${SANS}" font-size="27" font-weight="700" fill="#0F294A">State one clear idea upfront</text>

  <rect x="520" y="250" width="32" height="32" fill="none" stroke="#0F294A" stroke-width="2.5"/>
  <path d="M528,266 L534,272 L544,260" fill="none" stroke="#0284C7" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/>
  <text x="582" y="276" font-family="${SANS}" font-size="27" font-weight="700" fill="#0F294A">Keep sentences short and human</text>

  <rect x="520" y="391" width="32" height="32" fill="none" stroke="#0F294A" stroke-width="2.5"/>
  <path d="M528,407 L534,413 L544,401" fill="none" stroke="#0284C7" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/>
  <text x="582" y="417" font-family="${SANS}" font-size="27" font-weight="700" fill="#0F294A">Remove private numbers or emails</text>

  <rect x="520" y="532" width="32" height="32" fill="none" stroke="#0F294A" stroke-width="2.5"/>
  <path d="M528,548 L534,554 L544,542" fill="none" stroke="#0284C7" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/>
  <text x="582" y="558" font-family="${SANS}" font-size="27" font-weight="700" fill="#0F294A">Invite a genuine conversation</text>
</svg>
`);

/** 12. Cream & Beige — Editorial Notebook Split (warm linen spine layout) */
const creamBeigeEditorial = svgToDataUri(`
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 675" width="1200" height="675">
  <rect width="1200" height="675" fill="#FBF6EE"/>
  <!-- Left warm beige page band -->
  <rect width="450" height="675" fill="#EFE4D2"/>
  <line x1="450" y1="0" x2="450" y2="675" stroke="#DECBB0" stroke-width="2"/>
  <!-- Bookplate decorative stamp -->
  <rect x="86" y="102" width="278" height="278" rx="14" fill="#FBF6EE" stroke="#C7B293" stroke-width="2"/>
  <rect x="102" y="118" width="246" height="246" rx="8" fill="none" stroke="#B45309" stroke-opacity="0.35" stroke-width="1.5" stroke-dasharray="6 5"/>
  <text x="225" y="216" text-anchor="middle" font-family="${SANS}" font-size="16" font-weight="700" letter-spacing="3" fill="#B45309">FIELD NOTES</text>
  <text x="225" y="282" text-anchor="middle" font-family="${SERIF}" font-size="68" font-weight="700" fill="#3B2F2F">Vol. IV</text>
  <line x1="168" y1="312" x2="282" y2="312" stroke="#B45309" stroke-width="2"/>
  <text x="86" y="458" font-family="${SANS}" font-size="18" font-weight="700" fill="#3B2F2F">Cream &amp; Beige</text>
  <text x="86" y="488" font-family="${SANS}" font-size="17" fill="#6B5A4E">Warm Editorial Layout</text>
  <text x="86" y="576" font-family="${SANS}" font-size="15" letter-spacing="2" fill="#92400E">WORK EXPERIENCES</text>
  <!-- Right serif reflection copy -->
  <text x="536" y="176" font-family="${SERIF}" font-size="120" fill="#E7D5BC">&#8220;</text>
  <text x="540" y="256" font-family="${SERIF}" font-size="46" font-weight="700" fill="#3B2F2F">Honest stories stay</text>
  <text x="540" y="318" font-family="${SERIF}" font-size="46" font-weight="700" fill="#3B2F2F">with readers longer</text>
  <text x="540" y="380" font-family="${SERIF}" font-size="46" font-weight="700" fill="#B45309">than loud headlines.</text>
  <line x1="540" y1="442" x2="1080" y2="442" stroke="#DECBB0" stroke-width="1.5"/>
  <text x="540" y="492" font-family="${SANS}" font-size="22" fill="#6B5A4E">Write from lived experience. Leave out the</text>
  <text x="540" y="526" font-family="${SANS}" font-size="22" fill="#6B5A4E">noise—and always protect private details.</text>
</svg>
`);

/** 13. Cream & Beige — Calm Journal Cover (framed sand magazine card) */
const creamBeigeJournal = svgToDataUri(`
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 675" width="1200" height="675">
  <rect width="1200" height="675" fill="#F3E8D8"/>
  <rect x="66" y="58" width="1068" height="559" rx="22" fill="#FBF6EE" stroke="#D6C2A5" stroke-width="2"/>
  <!-- Corner bracket marks -->
  <path d="M98,128 L98,90 L136,90" fill="none" stroke="#B45309" stroke-width="3"/>
  <path d="M1102,128 L1102,90 L1064,90" fill="none" stroke="#B45309" stroke-width="3"/>
  <path d="M98,547 L98,585 L136,585" fill="none" stroke="#B45309" stroke-width="3"/>
  <path d="M1102,547 L1102,585 L1064,585" fill="none" stroke="#B45309" stroke-width="3"/>
  <!-- Left editorial headline -->
  <text x="148" y="190" font-family="${SANS}" font-size="16" font-weight="700" letter-spacing="3.5" fill="#B45309">CAREER JOURNAL</text>
  <text x="148" y="280" font-family="${SERIF}" font-size="56" font-weight="700" fill="#3B2F2F">Slow Down.</text>
  <text x="148" y="348" font-family="${SERIF}" font-size="56" font-weight="700" fill="#3B2F2F">Build Depth.</text>
  <text x="148" y="422" font-family="${SANS}" font-size="23" fill="#6B5A4E">Three quiet principles for</text>
  <text x="148" y="456" font-family="${SANS}" font-size="23" fill="#6B5A4E">sustainable career momentum.</text>
  <!-- Right vertical dot index -->
  <line x1="726" y1="186" x2="726" y2="486" stroke="#DECBB0" stroke-width="2"/>
  <circle cx="726" cy="212" r="10" fill="#B45309"/>
  <text x="760" y="206" font-family="${SANS}" font-size="23" font-weight="700" fill="#3B2F2F">Read deeply</text>
  <text x="760" y="236" font-family="${SANS}" font-size="18" fill="#6B5A4E">Go beyond surface trends.</text>

  <circle cx="726" cy="336" r="10" fill="#3B2F2F"/>
  <text x="760" y="330" font-family="${SANS}" font-size="23" font-weight="700" fill="#3B2F2F">Ship steadily</text>
  <text x="760" y="360" font-family="${SANS}" font-size="18" fill="#6B5A4E">Small finished work beats plans.</text>

  <circle cx="726" cy="460" r="10" fill="#B45309"/>
  <text x="760" y="454" font-family="${SANS}" font-size="23" font-weight="700" fill="#3B2F2F">Stay curious</text>
  <text x="760" y="484" font-family="${SANS}" font-size="18" fill="#6B5A4E">Ask better questions weekly.</text>
</svg>
`);

/** 14. Peach & Coral — Sunburst Celebration (pastel achievement card) */
const peachCoralCelebration = svgToDataUri(`
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 675" width="1200" height="675">
  <defs>
    <linearGradient id="peachBg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#FFF1E6"/>
      <stop offset="100%" stop-color="#FFE0CC"/>
    </linearGradient>
  </defs>
  <rect width="1200" height="675" fill="url(#peachBg)"/>
  <!-- Warm coral sunburst arcs -->
  <circle cx="600" cy="675" r="520" fill="#FDBA74" fill-opacity="0.22"/>
  <circle cx="600" cy="675" r="390" fill="#FB923C" fill-opacity="0.18"/>
  <circle cx="600" cy="675" r="260" fill="#EA580C" fill-opacity="0.14"/>
  <!-- Centered rounded celebration card -->
  <rect x="190" y="102" width="820" height="440" rx="32" fill="#FFFFFF" stroke="#FED7AA" stroke-width="2"/>
  <circle cx="600" cy="186" r="34" fill="#FFF1E6" stroke="#FDBA74" stroke-width="2"/>
  <polygon points="600,164 607,180 624,180 610,190 615,206 600,196 585,206 590,190 576,180 593,180" fill="#EA580C"/>
  <text x="600" y="266" text-anchor="middle" font-family="${SANS}" font-size="18" font-weight="700" letter-spacing="3.5" fill="#C2410C">PROUD ACHIEVEMENT</text>
  <text x="600" y="348" text-anchor="middle" font-family="${SANS}" font-size="56" font-weight="800" fill="#7C2D12">A Milestone Worth</text>
  <text x="600" y="416" text-anchor="middle" font-family="${SANS}" font-size="56" font-weight="800" fill="#EA580C">Celebrating.</text>
  <text x="600" y="478" text-anchor="middle" font-family="${SANS}" font-size="22" fill="#78574A">Warm gratitude for every lesson and cheerleader along the way.</text>
</svg>
`);

/** 15. Peach & Coral — Layered Conversation Card (story/experience) */
const peachCoralStory = svgToDataUri(`
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 675" width="1200" height="675">
  <rect width="1200" height="675" fill="#FFF5EE"/>
  <!-- Overlapping rounded pastel shapes -->
  <rect x="740" y="-40" width="520" height="760" rx="180" fill="#FFE4D6" transform="rotate(8 960 340)"/>
  <circle cx="948" cy="212" r="88" fill="#FDBA74" fill-opacity="0.45"/>
  <rect x="74" y="90" width="600" height="495" rx="28" fill="#FFFFFF" stroke="#FED7AA" stroke-width="2"/>
  <rect x="122" y="142" width="10" height="72" rx="5" fill="#EA580C"/>
  <text x="150" y="168" font-family="${SANS}" font-size="16" font-weight="700" letter-spacing="3" fill="#C2410C">WORK EXPERIENCE</text>
  <text x="150" y="206" font-family="${SANS}" font-size="24" font-weight="700" fill="#7C2D12">What Actually Worked</text>
  <text x="122" y="294" font-family="${SERIF}" font-size="38" font-weight="700" fill="#431407">We traded long status</text>
  <text x="122" y="346" font-family="${SERIF}" font-size="38" font-weight="700" fill="#431407">meetings for 5-minute</text>
  <text x="122" y="398" font-family="${SERIF}" font-size="38" font-weight="700" fill="#EA580C">async check-ins.</text>
  <line x1="122" y1="454" x2="610" y2="454" stroke="#FFE4D6" stroke-width="2"/>
  <text x="122" y="502" font-family="${SANS}" font-size="20" fill="#78574A">Result: deeper focus and calmer sprints.</text>
  <!-- Right conversation card -->
  <rect x="724" y="296" width="400" height="224" rx="24" fill="#7C2D12"/>
  <text x="762" y="352" font-family="${SANS}" font-size="15" font-weight="700" letter-spacing="2.5" fill="#FDBA74">YOUR TURN</text>
  <text x="762" y="402" font-family="${SANS}" font-size="28" font-weight="700" fill="#FFFFFF">What small ritual</text>
  <text x="762" y="440" font-family="${SANS}" font-size="28" font-weight="700" fill="#FFFFFF">saved your week?</text>
  <text x="762" y="484" font-family="${SANS}" font-size="17" fill="#FFEDD5">Share in the comments &#8594;</text>
</svg>
`);

/** 16. Navy & White — Executive Memo Sidebar (corporate business update) */
const navyWhiteReport = svgToDataUri(`
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 675" width="1200" height="675">
  <rect width="1200" height="675" fill="#FFFFFF"/>
  <!-- Bold deep navy left panel -->
  <rect width="416" height="675" fill="#0F294A"/>
  <rect x="416" width="8" height="675" fill="#38BDF8"/>
  <text x="58" y="106" font-family="${SANS}" font-size="16" font-weight="700" letter-spacing="3" fill="#7DD3FC">EXECUTIVE MEMO</text>
  <text x="58" y="220" font-family="${SANS}" font-size="48" font-weight="800" fill="#FFFFFF">Steady</text>
  <text x="58" y="276" font-family="${SANS}" font-size="48" font-weight="800" fill="#FFFFFF">Growth.</text>
  <text x="58" y="332" font-family="${SANS}" font-size="48" font-weight="800" fill="#7DD3FC">Clear</text>
  <text x="58" y="388" font-family="${SANS}" font-size="48" font-weight="800" fill="#7DD3FC">Values.</text>
  <line x1="58" y1="454" x2="180" y2="454" stroke="#38BDF8" stroke-width="3"/>
  <text x="58" y="514" font-family="${SANS}" font-size="19" fill="#E0F2FE">Quarterly business reflection</text>
  <text x="58" y="544" font-family="${SANS}" font-size="19" fill="#93C5FD">Navy &amp; White Edition</text>
  <!-- Right clean white bar chart and summary -->
  <text x="488" y="122" font-family="${SANS}" font-size="18" font-weight="700" letter-spacing="2" fill="#0284C7">FOCUS SNAPSHOT</text>
  <text x="488" y="168" font-family="${SANS}" font-size="34" font-weight="800" fill="#0F294A">Investing in the Fundamentals</text>
  <!-- Crisp minimalist rising bars -->
  <rect x="488" y="370" width="96" height="120" rx="10" fill="#DBEAFE"/>
  <rect x="614" y="318" width="96" height="172" rx="10" fill="#7DD3FC"/>
  <rect x="740" y="266" width="96" height="224" rx="10" fill="#0284C7"/>
  <rect x="866" y="216" width="96" height="274" rx="10" fill="#0F294A"/>
  <rect x="992" y="294" width="122" height="196" rx="10" fill="#F1F5F9" stroke="#CBD5E1" stroke-width="2"/>
  <text x="1053" y="384" text-anchor="middle" font-family="${SANS}" font-size="22" font-weight="800" fill="#0F294A">Trust</text>
  <text x="1053" y="416" text-anchor="middle" font-family="${SANS}" font-size="15" fill="#475569">First</text>
  <line x1="488" y1="492" x2="1114" y2="492" stroke="#0F294A" stroke-width="2"/>
  <text x="536" y="528" text-anchor="middle" font-family="${SANS}" font-size="16" font-weight="600" fill="#475569">Q1</text>
  <text x="662" y="528" text-anchor="middle" font-family="${SANS}" font-size="16" font-weight="600" fill="#475569">Q2</text>
  <text x="788" y="528" text-anchor="middle" font-family="${SANS}" font-size="16" font-weight="600" fill="#475569">Q3</text>
  <text x="914" y="528" text-anchor="middle" font-family="${SANS}" font-size="16" font-weight="700" fill="#0F294A">Q4</text>
  <text x="1053" y="528" text-anchor="middle" font-family="${SANS}" font-size="16" font-weight="600" fill="#0284C7">Core</text>
  <text x="488" y="592" font-family="${SANS}" font-size="18" fill="#64748B">Sample executive layout · Replace with approved public milestones only.</text>
</svg>
`);

/** 17. Navy & White — Geometric Corner Announcement */
const navyWhiteAnnouncement = svgToDataUri(`
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 675" width="1200" height="675">
  <rect width="1200" height="675" fill="#FFFFFF"/>
  <!-- Deep navy corner geometry -->
  <polygon points="0,0 260,0 0,260" fill="#0F294A"/>
  <polygon points="1200,675 940,675 1200,415" fill="#0F294A"/>
  <polygon points="1200,0 1070,0 1200,130" fill="#DBEAFE"/>
  <polygon points="0,675 130,675 0,545" fill="#DBEAFE"/>
  <rect x="86" y="74" width="1028" height="527" fill="none" stroke="#CBD5E1" stroke-width="1.5"/>
  <!-- Centered navy emblem -->
  <rect x="556" y="138" width="88" height="88" rx="18" fill="#0F294A"/>
  <rect x="576" y="158" width="48" height="48" rx="10" fill="none" stroke="#38BDF8" stroke-width="3"/>
  <circle cx="600" cy="182" r="8" fill="#FFFFFF"/>
  <text x="600" y="294" text-anchor="middle" font-family="${SANS}" font-size="18" font-weight="700" letter-spacing="4" fill="#0284C7">OFFICIAL ANNOUNCEMENT</text>
  <text x="600" y="382" text-anchor="middle" font-family="${SANS}" font-size="60" font-weight="800" fill="#0F294A">Stepping Into a New Role</text>
  <line x1="420" y1="426" x2="780" y2="426" stroke="#0F294A" stroke-width="2"/>
  <text x="600" y="482" text-anchor="middle" font-family="${SANS}" font-size="24" fill="#475569">Excited to collaborate, learn, and build thoughtfully</text>
  <text x="600" y="518" text-anchor="middle" font-family="${SANS}" font-size="24" fill="#475569">with an extraordinary team ahead.</text>
</svg>
`);

/** 18. Sage Green & White — Minimal Network Nodes (Technology & Innovation) */
const sageGreenClean = svgToDataUri(`
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 675" width="1200" height="675">
  <rect width="1200" height="675" fill="#FFFFFF"/>
  <!-- Organic sage right panel -->
  <path d="M640,0 L1200,0 L1200,675 L560,675 C510,480 680,290 640,0 Z" fill="#EDF5EE"/>
  <!-- Minimal geometric node constellation -->
  <g stroke="#2D6A4F" stroke-width="2" stroke-opacity="0.45">
    <line x1="780" y1="180" x2="960" y2="140"/>
    <line x1="960" y1="140" x2="1050" y2="310"/>
    <line x1="780" y1="180" x2="860" y2="350"/>
    <line x1="860" y1="350" x2="1050" y2="310"/>
    <line x1="860" y1="350" x2="780" y2="510"/>
    <line x1="860" y1="350" x2="1010" y2="495"/>
    <line x1="1050" y1="310" x2="1010" y2="495"/>
  </g>
  <circle cx="780" cy="180" r="18" fill="#FFFFFF" stroke="#2D6A4F" stroke-width="3"/>
  <circle cx="960" cy="140" r="24" fill="#2D6A4F"/>
  <circle cx="1050" cy="310" r="16" fill="#B7E4C7" stroke="#1B4332" stroke-width="2.5"/>
  <circle cx="860" cy="350" r="30" fill="#1B4332"/>
  <circle cx="860" cy="350" r="10" fill="#D8F3DC"/>
  <circle cx="780" cy="510" r="14" fill="#52B788"/>
  <circle cx="1010" cy="495" r="20" fill="#FFFFFF" stroke="#2D6A4F" stroke-width="3"/>
  <!-- Left clean editorial typography -->
  <rect x="82" y="138" width="48" height="5" rx="2.5" fill="#2D6A4F"/>
  <text x="82" y="188" font-family="${SANS}" font-size="17" font-weight="700" letter-spacing="3.2" fill="#2D6A4F">SAGE GREEN &amp; WHITE</text>
  <text x="82" y="278" font-family="${SANS}" font-size="54" font-weight="800" fill="#1B4332">Sustainable</text>
  <text x="82" y="344" font-family="${SANS}" font-size="54" font-weight="800" fill="#1B4332">Innovation</text>
  <text x="82" y="410" font-family="${SANS}" font-size="54" font-weight="800" fill="#2D6A4F">Starts Simple.</text>
  <text x="82" y="482" font-family="${SANS}" font-size="22" fill="#4A6356">Build resilient tools designed for</text>
  <text x="82" y="516" font-family="${SANS}" font-size="22" fill="#4A6356">clarity, longevity, and human trust.</text>
</svg>
`);

/** 19. Soft Gradients — Creative Aurora Studio (pastel multi-gradient collage) */
const creativeSoftGradient = svgToDataUri(`
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 675" width="1200" height="675">
  <defs>
    <linearGradient id="aurora" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#E0F2FE"/>
      <stop offset="48%" stop-color="#F3E8FF"/>
      <stop offset="100%" stop-color="#FCE7F3"/>
    </linearGradient>
    <linearGradient id="btnGrad" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0%" stop-color="#0284C7"/>
      <stop offset="100%" stop-color="#7C3AED"/>
    </linearGradient>
  </defs>
  <rect width="1200" height="675" fill="url(#aurora)"/>
  <!-- Soft floating gradient orbs -->
  <circle cx="210" cy="140" r="170" fill="#FFFFFF" fill-opacity="0.45"/>
  <circle cx="1020" cy="540" r="220" fill="#BAE6FD" fill-opacity="0.45"/>
  <!-- Spark geometric stars -->
  <path d="M180,500 L189,524 L213,533 L189,542 L180,566 L171,542 L147,533 L171,524 Z" fill="#6366F1" fill-opacity="0.45"/>
  <path d="M1018,124 L1026,144 L1046,152 L1026,160 L1018,180 L1010,160 L990,152 L1010,144 Z" fill="#DB2777" fill-opacity="0.45"/>
  <!-- Layered glass card centerpiece -->
  <rect x="190" y="138" width="840" height="404" rx="30" fill="#FFFFFF" fill-opacity="0.52" stroke="#FFFFFF" stroke-width="2" transform="rotate(-2.5 610 340)"/>
  <rect x="180" y="128" width="840" height="404" rx="30" fill="#FFFFFF" fill-opacity="0.88" stroke="#FFFFFF" stroke-width="2"/>
  <rect x="242" y="192" width="136" height="8" rx="4" fill="url(#btnGrad)"/>
  <text x="242" y="242" font-family="${SANS}" font-size="18" font-weight="700" letter-spacing="3.5" fill="#4F46E5">CREATIVE PERSPECTIVE</text>
  <text x="242" y="328" font-family="${SANS}" font-size="56" font-weight="800" fill="#1E293B">Fresh Ideas Come</text>
  <text x="242" y="394" font-family="${SANS}" font-size="56" font-weight="800" fill="#4F46E5">From Playful Curiosity.</text>
  <text x="242" y="462" font-family="${SANS}" font-size="23" fill="#475569">Soft gradients, open whitespace, and one bold thought at a time.</text>
</svg>
`);

/** 20. Lavender & Pink — Creative Polaroid Frame */
const lavenderPinkNote = svgToDataUri(`
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 675" width="1200" height="675">
  <rect width="1200" height="675" fill="#FCE7F3"/>
  <rect x="0" y="0" width="540" height="675" fill="#F3E8FF"/>
  <!-- Offset polaroid cards -->
  <rect x="92" y="112" width="440" height="456" rx="18" fill="#FFFFFF" stroke="#E9D5FF" stroke-width="2" transform="rotate(-4 312 340)"/>
  <rect x="122" y="142" width="380" height="296" rx="12" fill="#E9D5FF" transform="rotate(-4 312 340)"/>
  <circle cx="308" cy="284" r="78" fill="#FBCFE8" transform="rotate(-4 312 340)"/>
  <circle cx="308" cy="284" r="42" fill="#7C3AED" transform="rotate(-4 312 340)"/>
  <text x="316" y="502" text-anchor="middle" font-family="${SERIF}" font-size="26" fill="#4C1D95" transform="rotate(-4 312 340)">Note to self · 2026</text>
  <!-- Right bold note layout -->
  <text x="614" y="162" font-family="${SANS}" font-size="17" font-weight="700" letter-spacing="3.2" fill="#DB2777">LAVENDER &amp; PINK</text>
  <text x="614" y="246" font-family="${SANS}" font-size="50" font-weight="800" fill="#4C1D95">You Don&#8217;t Have to</text>
  <text x="614" y="308" font-family="${SANS}" font-size="50" font-weight="800" fill="#4C1D95">Post Every Day</text>
  <text x="614" y="370" font-family="${SANS}" font-size="50" font-weight="800" fill="#DB2777">to Grow.</text>
  <line x1="614" y1="422" x2="1080" y2="422" stroke="#FBCFE8" stroke-width="3"/>
  <text x="614" y="476" font-family="${SANS}" font-size="22" fill="#6B5B82">One thoughtful update beats five</text>
  <text x="614" y="510" font-family="${SANS}" font-size="22" fill="#6B5B82">rushed posts. Protect your voice.</text>
</svg>
`);

export const POST_DESIGN_IMAGES = {
  skyHorizonAnnouncement,
  skyMilestoneFrame,
  skyCareerTimeline,
  skyEditorialQuote,
  pastelSageCream,
  pastelLavenderBlush,
  pastelApricotSky,
  gradientMorningAzure,
  gradientDuskCobalt,
  corporateExecutiveBrief,
  minimalSwissChecklist,
  creamBeigeEditorial,
  creamBeigeJournal,
  peachCoralCelebration,
  peachCoralStory,
  navyWhiteReport,
  navyWhiteAnnouncement,
  sageGreenClean,
  creativeSoftGradient,
  lavenderPinkNote,
} as const;
