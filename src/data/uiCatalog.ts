import type { BaseTile, UiState } from '../types/promptforge';

export const UI_DEVICES: { id: string; label: string; desc: string }[] = [
  { id: 'desktop_web', label: 'Desktop Web App', desc: 'Full workspace optimized for 1280px+ screens' },
  { id: 'responsive_saas', label: 'Responsive SaaS', desc: 'Fluid desktop workspace that collapses cleanly to mobile' },
  { id: 'mobile_app', label: 'Mobile App (iOS/Android)', desc: 'Thumb-friendly bottom nav and crisp touch targets' },
  { id: 'landing_page', label: 'Marketing / Product Site', desc: 'Story-driven editorial showcase built for conversion' },
];

export const UI_AESTHETICS: BaseTile[] = [
  {
    id: 'dark_studio',
    label: 'Dark Creative Studio',
    shortDesc: 'Obsidian depth, crisp hairlines',
    laymanAnalogy: 'Feels like Linear or Runway—calm deep charcoal surfaces that let content and media shine without eye strain.',
    promptFragment: 'Dark Creative Studio aesthetic (inspired by Linear and Runway): layered obsidian surfaces, 1px subtle neutral hairline borders, razor-sharp typography, zero visual noise',
    exhaustiveFragment: 'elevated surface hierarchy (#0B0C10 base, #12141B panels, #191C26 interactive controls), crisp specular top highlights, high-contrast bone-white text',
  },
  {
    id: 'warm_editorial',
    label: 'Warm Editorial',
    shortDesc: 'Paper tones, generous whitespace',
    laymanAnalogy: 'Feels like Notion or Kinfolk magazine—warm off-white paper canvas, crisp black ink, effortless calm.',
    promptFragment: 'Warm Editorial aesthetic: sunlit off-white paper surfaces, high-legibility charcoal ink, generous breathing room, calm tactile borders',
    exhaustiveFragment: 'subtle stone-tinted secondary panels, refined hairline dividers, effortless scannability without boxy clutter',
  },
  {
    id: 'bento_modular',
    label: 'Bento Modular',
    shortDesc: 'Clean Apple-style card grid',
    laymanAnalogy: 'Organizes different features into neat, interlocking boxes of varied sizes—just like a Japanese bento box or Apple keynote slide.',
    promptFragment: 'Bento Modular design system: asymmetrically balanced rounded grid modules, clear visual anchoring per tile, crisp uniform gutter rhythm',
    exhaustiveFragment: 'each module serves exactly one purpose with intentional hierarchy and clean inner padding',
  },
  {
    id: 'frosted_glass',
    label: 'Frosted Glass',
    shortDesc: 'Translucent depth & soft blur',
    laymanAnalogy: 'Panels look like lightly frosted glass floating over subtle ambient lighting—modern and atmospheric like macOS Vision.',
    promptFragment: 'Refined translucent frosted-glass surfaces using subtle backdrop blur, crisp 1px edge highlights, and disciplined contrast for readability',
    exhaustiveFragment: 'avoid muddy low-contrast overlays; ensure body text always exceeds WCAG AA contrast over translucent layers',
  },
  {
    id: 'neo_brutal',
    label: 'Neo-Brutalist',
    shortDesc: 'Bold ink borders, tactile punch',
    laymanAnalogy: 'Playful poster-like energy with thick crisp outlines, punchy color blocks, and unmistakable clickable buttons.',
    promptFragment: 'Neo-Brutalist graphic interface: crisp solid 2px ink borders, offset hard-edge shadows, bold confident color blocks, tactile press states',
    exhaustiveFragment: 'disciplined spacing and clean alignment so the bold graphic personality stays effortless to navigate',
  },
  {
    id: 'swiss_minimal',
    label: 'Swiss Minimalist',
    shortDesc: 'Strict grid, typographic clarity',
    laymanAnalogy: 'Like a Dieter Rams Braun radio or Swiss train timetable—zero decoration, pure mathematical precision.',
    promptFragment: 'International Swiss Minimalist aesthetic: strict mathematical alignment, typographic hierarchy driving layout, monochromatic clarity with one surgical accent color',
    exhaustiveFragment: 'zero ornamental shadows or superfluous icons; whitespace and proportion carry the visual elegance',
  },
];

export const UI_LAYOUTS: BaseTile[] = [
  {
    id: 'sidebar_workspace',
    label: 'Sidebar + Canvas',
    shortDesc: 'Left nav rail + main focus area',
    laymanAnalogy: 'Classic productivity layout (like Slack or Notion) where navigation stays calmly on the left.',
    promptFragment: 'persistent collapsible left navigation sidebar paired with a fluid primary content canvas',
  },
  {
    id: 'split_workbench',
    label: 'Split Studio Workbench',
    shortDesc: 'Controls left + live preview right',
    laymanAnalogy: 'Build on the left and watch your live result update instantly on the right without scrolling away.',
    promptFragment: 'two-column split workbench layout with scrollable interactive controls on the left and a sticky live output/inspector panel on the right',
  },
  {
    id: 'bento_dashboard',
    label: 'Bento Overview Grid',
    shortDesc: 'At-a-glance modular tiles',
    laymanAnalogy: 'Shows your most important numbers, shortcuts, and previews side-by-side in crisp visual blocks.',
    promptFragment: 'responsive multi-span bento grid prioritizing top-level KPIs, visual previews, and quick actions above the fold',
  },
  {
    id: 'hero_editorial',
    label: 'Hero + Story Sections',
    shortDesc: 'Clean narrative landing flow',
    laymanAnalogy: 'Starts with one bold promise and visual showcase at the top, followed by clear digestible sections down the page.',
    promptFragment: 'focused editorial landing layout with an immediate value-proposition hero, interactive proof showcase, and clear structured feature bands',
  },
  {
    id: 'kanban_board',
    label: 'Kanban Columns',
    shortDesc: 'Visual stage-by-stage workflow',
    laymanAnalogy: 'Cards arranged in left-to-right progress columns (like Trello) so you immediately see what is in progress.',
    promptFragment: 'horizontal multi-column Kanban workflow board with crisp draggable cards, status counts, and quick-add affordances',
  },
  {
    id: 'feed_inspector',
    label: 'Master-Detail List',
    shortDesc: 'Scannable list + detail drawer',
    laymanAnalogy: 'Like Apple Mail—click any item in the list on the left to inspect or edit full details smoothly on the right.',
    promptFragment: 'master-detail list layout with fast filtering/search on the left and a rich contextual detail pane on the right',
  },
];

export const UI_PALETTES: BaseTile[] = [
  {
    id: 'obsidian_amber',
    label: 'Obsidian & Warm Amber',
    shortDesc: 'Deep studio charcoal + gold accent',
    laymanAnalogy: 'Feels like precision camera gear—warm amber highlights cut crisply through deep charcoal.',
    promptFragment: 'Obsidian & Warm Amber color system (#0B0C10 canvas, #141720 elevated cards, #F5A623 primary amber accent, #F4F5F7 bone-white text)',
    meta: { bg: '#0B0C10', surface: '#151822', accent: '#F5A623', text: '#F4F5F7' },
  },
  {
    id: 'paper_terracotta',
    label: 'Warm Paper & Terracotta',
    shortDesc: 'Cream canvas + clay orange',
    laymanAnalogy: 'Inviting, human, sunlit feel—like quality stationery with warm clay accents.',
    promptFragment: 'Warm Paper & Terracotta light palette (#FAF8F5 canvas, #FFFFFF cards, #D95D39 terracotta accent, #1C1917 espresso ink)',
    meta: { bg: '#FAF8F5', surface: '#FFFFFF', accent: '#D95D39', text: '#1C1917' },
  },
  {
    id: 'slate_emerald',
    label: 'Deep Slate & Emerald',
    shortDesc: 'Calm charcoal + crisp mint green',
    laymanAnalogy: 'Clean, trustworthy fintech and engineering energy—signals clarity, growth, and precision.',
    promptFragment: 'Deep Slate & Emerald palette (#0C1116 canvas, #141C24 surface, #10B981 emerald accent, #EEF2F6 crisp light text)',
    meta: { bg: '#0C1116', surface: '#141C24', accent: '#10B981', text: '#EEF2F6' },
  },
  {
    id: 'midnight_sky',
    label: 'Midnight & Ice Blue',
    shortDesc: 'Ink navy + crisp electric sky',
    laymanAnalogy: 'Sleek modern aerospace feel—cool dark slate lit by crisp sky-blue interactive controls.',
    promptFragment: 'Midnight & Ice Blue palette (#090E1A canvas, #111829 surfaces, #38BDF8 ice-blue accent, #F1F5F9 text)',
    meta: { bg: '#090E1A', surface: '#111829', accent: '#38BDF8', text: '#F1F5F9' },
  },
  {
    id: 'mono_crimson',
    label: 'Swiss Mono & Signal Red',
    shortDesc: 'Pure monochrome + Leica red dot',
    laymanAnalogy: 'Ultra-clean black, white, and gray where a single surgical red accent guides every key click.',
    promptFragment: 'Swiss Monochrome & Signal Red palette (#F7F7F5 canvas, #FFFFFF surface, #E11D48 surgical red accent, #111111 ink)',
    meta: { bg: '#F7F7F5', surface: '#FFFFFF', accent: '#E11D48', text: '#111111' },
  },
  {
    id: 'sage_cream',
    label: 'Linen & Forest Sage',
    shortDesc: 'Calm organic wellness tones',
    laymanAnalogy: 'Peaceful, restorative nature-inspired palette—great for health, habits, journaling, or learning apps.',
    promptFragment: 'Linen & Forest Sage palette (#F4F6F2 canvas, #FFFFFF cards, #2F6F4E forest sage accent, #18231D dark pine text)',
    meta: { bg: '#F4F6F2', surface: '#FFFFFF', accent: '#2F6F4E', text: '#18231D' },
  },
];

export const UI_TYPOGRAPHY: BaseTile[] = [
  {
    id: 'geometric_sans',
    label: 'Geometric Tech Sans',
    shortDesc: 'Plus Jakarta / Inter clarity',
    laymanAnalogy: 'Clean, ultra-legible modern software lettering with tight crisp headlines and calm body text.',
    promptFragment: 'Geometric neo-grotesque typography (Inter / Plus Jakarta Sans) with tight -0.02em display tracking and generous 1.6 body line-height',
  },
  {
    id: 'editorial_serif',
    label: 'Editorial Serif + Sans',
    shortDesc: 'Magazine headlines + clean UI',
    laymanAnalogy: 'Pairs classy book-style headlines with clean modern buttons—feels smart, cultured, and human.',
    promptFragment: 'Editorial typography pairing expressive high-contrast serif display headings (Instrument Serif / Newsreader) with crisp sans-serif UI controls',
  },
  {
    id: 'precision_mono',
    label: 'Precision Studio Mono',
    shortDesc: 'Technical sans + JetBrains Mono',
    laymanAnalogy: 'Uses crisp typewriter-style numbers and labels for data, specs, and badges—feels pro-grade and exact.',
    promptFragment: 'Precision studio pairing clean geometric sans with monospace (JetBrains Mono) for metrics, tags, timestamps, and code-like specs',
  },
  {
    id: 'friendly_rounded',
    label: 'Warm Rounded Sans',
    shortDesc: 'Approachable consumer softness',
    laymanAnalogy: 'Slightly softer rounded letters that immediately feel welcoming, friendly, and unintimidating.',
    promptFragment: 'Approachable geometric rounded sans typography (Nunito / Outfit) with warm spacing and effortless readability',
  },
];

export const UI_DENSITY: BaseTile[] = [
  {
    id: 'airy',
    label: 'Airy & Editorial',
    shortDesc: 'Generous breathing room',
    laymanAnalogy: 'Lots of open space around every element—feels calm, luxurious, and impossible to get overwhelmed by.',
    promptFragment: 'airy spacing scale (24px–32px section padding, generous breathing room, calm scannability)',
  },
  {
    id: 'balanced',
    label: 'Balanced Studio',
    shortDesc: 'Sweet spot of clarity & power',
    laymanAnalogy: 'Comfortable everyday spacing—shows plenty of useful controls without ever feeling cramped.',
    promptFragment: 'balanced studio density (16px–20px card padding, clear 8px rhythm, crisp alignment)',
  },
  {
    id: 'pro_dense',
    label: 'Pro High-Density',
    shortDesc: 'Compact power-user workbench',
    laymanAnalogy: 'Packs more data and tools cleanly onto one screen (like Bloomberg or Figma) so power users scroll less.',
    promptFragment: 'compact power-user density (10px–12px tight padding, tabular numerals, high information-to-chrome ratio)',
  },
];

export const UI_MOTION: BaseTile[] = [
  {
    id: 'subtle_tactile',
    label: 'Subtle Tactile Micro-Motion',
    shortDesc: 'Crisp 150ms hover & press feedback',
    laymanAnalogy: 'Buttons and cards respond gently when you hover or click—feels solid and alive without slowing you down.',
    promptFragment: 'refined 150ms cubic-bezier micro-interactions on hover, focus, and active states with zero distracting bounce',
  },
  {
    id: 'fluid_spring',
    label: 'Fluid Spring Choreography',
    shortDesc: 'Smooth spatial glides & drawers',
    laymanAnalogy: 'Panels, tabs, and modals glide naturally like an iPhone screen—smooth and expressive.',
    promptFragment: 'fluid spring-physics transitions for tab indicators, drawers, and card reveals, respecting prefers-reduced-motion',
  },
  {
    id: 'calm_instant',
    label: 'Instant / Zero-Distraction',
    shortDesc: 'Snappy immediate state switches',
    laymanAnalogy: 'Everything responds instantaneously with minimal animation—focused purely on speed.',
    promptFragment: 'ultra-snappy instant transitions prioritizing raw speed and zero motion distraction',
  },
];

export const UI_POLISH_RULES: { id: string; label: string; analogy: string; promptText: string }[] = [
  {
    id: 'wcag_aa',
    label: 'WCAG AA Contrast & Accessibility',
    analogy: 'Guarantees text is crisp and easy to read for everyone, with proper keyboard focus rings.',
    promptText: 'Enforce WCAG AA text contrast (4.5:1+), semantic HTML landmarks, ARIA labels, and visible keyboard focus states.',
  },
  {
    id: 'all_states',
    label: 'Empty, Loading & Error States',
    analogy: 'Designs what users see before they add data, while waiting, or if something fails—no broken blank screens.',
    promptText: 'Design intentional empty states with helpful CTAs, skeleton loading placeholders, and plain-English recoverable error messages.',
  },
  {
    id: 'responsive_fluid',
    label: 'Fluid Mobile-to-Desktop Breakpoints',
    analogy: 'Automatically rearranges sidebars and grids cleanly on phones, tablets, and widescreen monitors.',
    promptText: 'Ensure zero horizontal overflow across 375px mobile, 768px tablet, and 1440px+ desktop viewports using CSS Grid/Flexbox.',
  },
  {
    id: 'no_cliches',
    label: 'Zero Generic AI UI Clichés',
    analogy: 'Bans cheesy neon glows, gradient headline text, and cluttered fake stats so the UI looks human-designed.',
    promptText: 'Avoid cliché AI-generated aesthetics: no gratuitous purple-glow dark gradients, no pulsing hero pills, no decorative fake telemetry, and no over-nested cards.',
  },
  {
    id: 'real_copy',
    label: 'Authentic Domain Copy (No Lorem Ipsum)',
    analogy: 'Uses realistic, believable sample data and friendly microcopy instead of gibberish placeholder text.',
    promptText: 'Populate every label, preview, and empty state with realistic domain-specific microcopy—never use Lorem Ipsum or generic Foo/Bar placeholders.',
  },
];

export const DEFAULT_UI_STATE: UiState = {
  appIdea: 'A personal habit and deep-work tracker where users see daily streaks, focus timers, and weekly momentum',
  device: 'responsive_saas',
  aesthetic: 'dark_studio',
  layout: 'split_workbench',
  palette: 'obsidian_amber',
  typography: 'geometric_sans',
  density: 'balanced',
  motion: 'subtle_tactile',
  polishRules: ['wcag_aa', 'all_states', 'responsive_fluid', 'no_cliches', 'real_copy'],
};

export const UI_RECIPES: {
  id: string;
  title: string;
  subtitle: string;
  badge: string;
  patch: Partial<UiState>;
}[] = [
  {
    id: 'linear_saas',
    title: 'Linear-Grade Dark SaaS',
    subtitle: 'Dark Studio • Split Workbench • Obsidian Amber',
    badge: 'Pro Tool',
    patch: {
      device: 'desktop_web',
      aesthetic: 'dark_studio',
      layout: 'split_workbench',
      palette: 'obsidian_amber',
      typography: 'precision_mono',
      density: 'balanced',
      motion: 'subtle_tactile',
    },
  },
  {
    id: 'editorial_journal',
    title: 'Calm Editorial Workspace',
    subtitle: 'Warm Editorial • Sidebar • Paper & Terracotta',
    badge: 'Writing',
    patch: {
      device: 'responsive_saas',
      aesthetic: 'warm_editorial',
      layout: 'sidebar_workspace',
      palette: 'paper_terracotta',
      typography: 'editorial_serif',
      density: 'airy',
      motion: 'calm_instant',
    },
  },
  {
    id: 'apple_bento',
    title: 'Consumer Fintech Bento',
    subtitle: 'Bento Modular • Deep Slate & Emerald',
    badge: 'Consumer',
    patch: {
      device: 'responsive_saas',
      aesthetic: 'bento_modular',
      layout: 'bento_dashboard',
      palette: 'slate_emerald',
      typography: 'geometric_sans',
      density: 'balanced',
      motion: 'fluid_spring',
    },
  },
  {
    id: 'wellness_mobile',
    title: 'Serene Wellness Mobile App',
    subtitle: 'Swiss Minimal • Linen & Forest Sage',
    badge: 'Mobile',
    patch: {
      device: 'mobile_app',
      aesthetic: 'swiss_minimal',
      layout: 'hero_editorial',
      palette: 'sage_cream',
      typography: 'friendly_rounded',
      density: 'airy',
      motion: 'fluid_spring',
    },
  },
];
