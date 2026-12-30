# Nissan Z Forum: MVP Build Spec

Owner: Architect. For: Chief of Staff, Developer 1, Developer 2.
Date: Dec 26, 2026.
Scope: a clickable MVP mockup. The owner wants to see how a modern Nissan Z forum looks and to try the buttons before the full site is built. There is no backend in this phase. All state lives in the browser (`localStorage`).

---

## 0. Context and decisions already made

What the owner asked for (voice call, Dec 26, 2026):
- Old car forums "look very antiquated and old... very ugly." He wants a modern version with a "very cool" UI, only for Nissan Z cars.
- Cover every Z generation, with subcategories. Include posts, replies, and DIY guides.
- "Don't build the whole website." Build an MVP so he can "see what it would look like and play around with a few buttons."
- The team works on its own. Only ask the owner about decisions the team cannot make.

What Chief of Staff added:
- Save the spec at `./spec.md`.
- Dark graphite base, subtle Nissan Z red accents, optional light mode, desktop and mobile layouts.
- All 7 generations plus an "All Generations" view.
- Six core subcategories (listed in section 2).
- Client-side persistence in `localStorage`, with data models ready for a future backend.

Decisions made by the Architect (routine, can change later):
- **Brand name: ZLINE.** Short, modern, and easy to say. It hints at the Z and at a timeline of generations. Backup names: **Z Society**, **Fairlady Hub**. The owner can rename it later. The name is only a text logo, so a change takes minutes.
- **Stack: Vite + React + TypeScript + Tailwind CSS.** This is the fastest way to ship a static, clickable preview. No server is needed. Next.js can come later if the full site needs server rendering.
- **Images:** use local placeholder art (CSS gradients, chassis silhouettes, or generated images saved in the repo). Do not hotlink images from other forums. Broken hotlinked images are one of the main reasons old forums look bad.

---

## 1. Brand name and visual direction

### 1.1 Brand
- **Name:** ZLINE
- **Tagline:** "Every Z. One community."
- **Logo:** the word "ZLINE" in a bold, slightly wide sans-serif. The "Z" is in accent red. Optional: a thin red slash after the word.

### 1.2 Design lessons from research
- **Legacy forums (vBulletin / XenForo style, for example MY350Z):** dense tables with "Forum / Last Post / Threads / Posts" columns, long lists of sub-forums, ads, and signatures. MY350Z repeats the same tech sections for each model (350Z Tech Area, 370Z Tech Area), which makes the menu long. Dark mode there needs a login.
- **Lost images:** many old DIY guides lost their photos when image hosts such as Photobucket changed their terms. Owners still complain about this. Lesson: keep media inside the platform and always show a clean fallback.
- **Good pattern to copy (XenonZcar):** content grouped by chassis code (S30, S130, Z31...), then by Basics, Issues, Modifications, and Reference. Owners think in chassis codes. Lesson: make the chassis code the main way to navigate.
- **Modern forum patterns (Discourse, Reddit):** card feeds, solved markers, tags, instant search, dark mode, and mobile-first reading.

### 1.3 Principles
1. **Fast and calm.** No tables, no ads, no signatures. Cards with clear spacing.
2. **Media-forward.** Every thread card can show a photo. Build journals lead with photos.
3. **Mobile-first.** Most owners read forums on a phone in the garage.
4. **Generation-aware.** The chosen generation is always visible and filters everything.
5. **Answers are easy to find.** DIY guides show tools and torque specs. Solved questions show the fix at the top.
6. **Every button works.** A button either does something or shows a small toast: "Coming in the full site."

### 1.4 Color tokens
Use CSS variables so the theme toggle only swaps variable values.

| Token | Dark (default) | Light | Use |
|---|---|---|---|
| `--bg` | `#0E0F12` | `#F5F6F8` | Page background |
| `--surface` | `#16181D` | `#FFFFFF` | Cards, panels |
| `--surface-2` | `#1E2128` | `#EDEFF3` | Hover, inputs, pills |
| `--border` | `#2A2E37` | `#DDE0E6` | Lines, card borders |
| `--text` | `#F2F3F5` | `#14161A` | Main text |
| `--text-muted` | `#9AA1AD` | `#5B6270` | Meta text |
| `--accent` | `#E10600` | `#C8102E` | Z / NISMO red: primary buttons, active states |
| `--accent-soft` | `rgba(225,6,0,0.14)` | `rgba(200,16,46,0.10)` | Active pill background |
| `--success` | `#2FBF71` | `#1E9E5A` | Solved badge |
| `--warning` | `#F2B233` | `#B7791F` | WTB / caution |

Rules:
- Use red sparingly: active generation, primary button, solved-free highlights, logo. Not for large areas.
- Each generation gets a small color dot for quick recognition (defined in section 2.1).

### 1.5 Type, spacing, shape
- **Font:** Inter (or system sans) for UI and body. Headings: Inter Tight, or Inter at weight 700 with tight letter spacing. Chassis codes and spec numbers: a monospace font such as JetBrains Mono.
- **Sizes:** page title 28–32 px, card title 16–18 px, body 15–16 px, meta 12–13 px. Line height for post text: 1.6.
- **Spacing scale:** 4, 8, 12, 16, 24, 32, 48 px.
- **Radius:** cards 14 px, pills 999 px, buttons 10 px, modals 18 px.
- **Shadows:** very soft in dark mode; use borders more than shadows. Light mode may use soft shadows.
- **Motion:** 150–200 ms ease for hover, pill changes, and modal open. Respect `prefers-reduced-motion`.

### 1.6 Layout
**Desktop (1024 px and wider): 3 columns**
- Left (240 px): logo, generation list (All + 7), subcategory list, My Garage.
- Center (fluid, max 820 px): spec banner, feed controls, thread feed or thread detail.
- Right (300 px): generation quick specs, trending threads, saved posts, active garage. Hide the right column between 1024 and 1279 px if space is tight.

**Mobile (below 768 px)**
- Top bar: logo, search icon, theme toggle, avatar.
- Horizontal scrolling generation chips under the top bar.
- Subcategory pills as a second horizontal scrolling row.
- Single-column feed.
- Bottom tab bar: Home, Search, **New** (center, red), Saved, Garage.
- New Thread opens as a full-screen sheet. Thread detail is a full page with a back button.

**Tablet (768–1023 px):** left sidebar collapses to icons or a drawer. No right column.

---

## 2. Information architecture

### 2.1 Generations
Use these years as given in the brief. They are the common North American model years.

| Order | ID (`GenerationId`) | Chassis | Models | Years | Engine(s) | Dot color |
|---|---|---|---|---|---|---|
| 0 | `all` | All | All Generations | 1969–present | — | `#9AA1AD` |
| 1 | `s30` | S30 | Datsun 240Z / 260Z / 280Z | 1969–1978 | L24 / L26 / L28 straight-six | `#E8B23A` |
| 2 | `s130` | S130 | Datsun 280ZX | 1979–1983 | L28E / L28ET | `#C9A27E` |
| 3 | `z31` | Z31 | Nissan 300ZX | 1984–1989 | VG30E / VG30ET V6 | `#8E9BAA` |
| 4 | `z32` | Z32 | Nissan 300ZX | 1990–2000 | VG30DE / VG30DETT twin-turbo V6 | `#3B82F6` |
| 5 | `z33` | Z33 | Nissan 350Z | 2003–2008 | VQ35DE / VQ35HR V6 | `#F97316` |
| 6 | `z34` | Z34 | Nissan 370Z | 2009–2020 | VQ37VHR V6 | `#A855F7` |
| 7 | `rz34` | RZ34 | Nissan Z (Sport, Performance, Proto Spec, NISMO) | 2023–present | VR30DDTT twin-turbo V6 | `#E10600` |

Each generation also has a one-line description and 3–4 "known for" tags for the spec banner. Example for Z32: "Twin-turbo icon", tags `VG30DETT`, `Twin Turbo`, `T-top`.

### 2.2 Subcategories
| ID (`CategoryId`) | Label | Short label (mobile) | Thread detail shows |
|---|---|---|---|
| `all` | All Posts | All | Standard thread |
| `diy` | DIY & Tech Guides | DIY | Difficulty, time, tools, step cards with torque specs and pro tips |
| `builds` | Build Journals | Builds | Build spec card and mod timeline |
| `engine` | Engine & Forced Induction | Engine | Standard thread, engine/tune tags |
| `chassis` | Brakes, Suspension & Fitment | Chassis | Standard thread, fitment tags (wheel size, offset, tire) |
| `maintenance` | Maintenance & Troubleshooting | Maintenance | Pinned "Solved" answer card when solved |
| `marketplace` | Marketplace (FS / WTB) | Market | Price, FS/WTB, location, condition, fitment |

Phase 2 ideas (not in MVP, show toast only if linked): General & Intros, Exterior / Interior / Electronics, Track & Drifting, Regional Meets & Events.

### 2.3 Navigation and discovery
- **Generation switcher:** always visible (sidebar on desktop, chips on mobile). Changing it updates the spec banner, the feed, subcategory counts, and the right panel.
- **Scope:** "All Generations" shows a mixed feed. Each card then shows its chassis badge.
- **Thread type badges:** DIY Guide, Build Log, Question, Solved, Discussion, FS, WTB.
- **Sort:** Trending, Newest, Most Helpful, Solved.
- **Instant search:** filters as the user types. It matches title, body, tags, chassis code (for example "Z32"), and author name. Search works inside the current generation and subcategory filters.

### 2.4 Routes
Use client-side routing (`react-router-dom`) so links and the browser Back button work.

| Route | View |
|---|---|
| `/` | Home feed, All Generations |
| `/g/:generationId` | Feed for one generation |
| `/g/:generationId/:categoryId` | Feed for one generation and subcategory |
| `/c/:categoryId` | Subcategory across all generations |
| `/t/:threadId` | Thread detail |
| `/saved` | Saved posts |
| `/garage` | My Garage |

Filters that are not in the path (search text, sort) live in query strings, for example `?q=csc&sort=helpful`, so a filtered view can be shared.

---

## 3. Component tree, data models, and interactive flows

### 3.1 Component tree
```
<App>
└─ <AppProviders>                 theme + forum store (Developer 2 state, Developer 1 theme)
   └─ <AppShell>                  responsive 3-column / mobile layout
      ├─ <TopNav>
      │  ├─ <BrandLogo/>          "ZLINE"
      │  ├─ <SearchBar/>          desktop inline; mobile opens <SearchSheet/>
      │  ├─ <ThemeToggle/>
      │  ├─ <GarageChip/>         shows active garage chassis codes
      │  └─ <NewThreadButton/>
      ├─ <LeftSidebar>            desktop / tablet drawer
      │  ├─ <GenerationList/>     All + 7 generations with dot + count
      │  ├─ <CategoryList/>
      │  └─ <MyGaragePanel/>
      ├─ <GenerationChips/>       mobile horizontal switcher
      ├─ <main>
      │  ├─ <GenerationSpecBanner/>  chassis, years, models, engine, counts, "known for" tags
      │  ├─ <FeedControls>
      │  │  ├─ <CategoryPills/>
      │  │  └─ <SortSelect/>
      │  ├─ <ActiveFilterBar/>    shows active filters + "Clear"
      │  ├─ <ThreadFeed>
      │  │  ├─ <ThreadCard/>      badge, chassis, title, excerpt, photo, author, stats
      │  │  └─ <EmptyState/>
      │  └─ <ThreadDetailView>    route /t/:threadId
      │     ├─ <ThreadHeader/>
      │     ├─ <DiyGuidePanel/>        category = diy
      │     ├─ <BuildJournalPanel/>    category = builds
      │     ├─ <SolvedAnswerCard/>     category = maintenance and solved
      │     ├─ <MarketplacePanel/>     category = marketplace
      │     ├─ <PostItem/>             reply; can be marked as solution
      │     ├─ <ReplyComposer/>
      │     └─ <ReactionBar/>          Helpful, Save, Share
      ├─ <RightPanel>             desktop wide
      │  ├─ <QuickSpecsCard/>
      │  ├─ <TrendingList/>
      │  └─ <SavedPreview/>
      ├─ <MobileTabBar/>
      ├─ <NewThreadModal/>        modal on desktop, full-screen sheet on mobile
      ├─ <GarageSelectorModal/>
      └─ <ToastHost/>
```

Shared small parts: `<Badge/>`, `<ChassisBadge/>`, `<SpecBadge/>`, `<Avatar/>`, `<Button/>`, `<Pill/>`, `<Modal/>`, `<PhotoPlaceholder/>`.

### 3.2 Data models (TypeScript)
Put these in `src/types/forum.ts`. Both developers import from this file. Do not copy or change the shapes without telling the other developer.

```ts
export type GenerationId = 's30' | 's130' | 'z31' | 'z32' | 'z33' | 'z34' | 'rz34';
export type GenerationFilter = GenerationId | 'all';

export type CategoryId = 'diy' | 'builds' | 'engine' | 'chassis' | 'maintenance' | 'marketplace';
export type CategoryFilter = CategoryId | 'all';

export type ThreadType = 'discussion' | 'question' | 'diy' | 'build' | 'fs' | 'wtb';
export type SortKey = 'trending' | 'newest' | 'helpful' | 'solved';
export type Theme = 'dark' | 'light';

export interface Generation {
  id: GenerationId;
  chassis: string;          // "Z32"
  models: string[];         // ["Nissan 300ZX"]
  years: string;            // "1990–2000"
  engines: string[];        // ["VG30DE", "VG30DETT"]
  summary: string;          // one line
  knownFor: string[];       // tags shown in banner
  color: string;            // dot color
  order: number;
}

export interface Category {
  id: CategoryId;
  label: string;
  shortLabel: string;
  description: string;
}

export interface User {
  id: string;
  username: string;
  avatarColor: string;      // fallback avatar background
  joinedYear: number;
  garage: GenerationId[];
  isCurrentUser?: boolean;  // the demo viewer, id "me"
}

export interface Photo {
  id: string;
  src?: string;             // local asset path; if missing, show PhotoPlaceholder
  alt: string;
  placeholderHue?: number;  // for generated gradient fallback
}

export interface DiyStep {
  n: number;
  title: string;
  body: string;
  torqueSpecs?: { fastener: string; value: string }[]; // e.g. { fastener: "Drain plug", value: "22–29 ft-lb" }
  tip?: string;
}

export interface DiyDetails {
  difficulty: 'Easy' | 'Moderate' | 'Hard';
  timeEstimate: string;     // "2–3 hours"
  tools: string[];
  parts?: string[];
  steps: DiyStep[];
}

export interface BuildMod {
  id: string;
  date: string;             // ISO date
  title: string;
  detail?: string;
  category?: 'Engine' | 'Suspension' | 'Wheels' | 'Brakes' | 'Exterior' | 'Interior' | 'Electronics';
}

export interface BuildDetails {
  vehicleLabel: string;     // "2004 350Z Track"
  power?: string;           // "332 whp"
  keyMods: string[];
  timeline: BuildMod[];
}

export interface MarketplaceDetails {
  listingType: 'FS' | 'WTB';
  price: number | null;     // null = "Make offer" / open
  currency: 'USD' | 'CAD';
  location: string;         // "Montreal, QC"
  condition: 'New' | 'Like New' | 'Good' | 'Fair' | 'For Parts';
  fits: GenerationId[];
  status: 'available' | 'pending' | 'sold';
}

export interface Post {
  id: string;
  threadId: string;
  authorId: string;
  body: string;
  photos?: Photo[];
  createdAt: string;        // ISO
  helpfulCount: number;
  isSolution?: boolean;
}

export interface Thread {
  id: string;
  title: string;
  body: string;
  authorId: string;
  generationId: GenerationId;
  categoryId: CategoryId;
  type: ThreadType;
  tags: string[];
  photos?: Photo[];
  createdAt: string;
  updatedAt: string;
  viewCount: number;
  replyCount: number;       // derived from posts; keep in sync
  helpfulCount: number;
  isSolved?: boolean;
  solutionPostId?: string;
  isPinned?: boolean;
  diy?: DiyDetails;
  build?: BuildDetails;
  marketplace?: MarketplaceDetails;
  isUserCreated?: boolean;
}

export interface FeedQuery {
  generation: GenerationFilter;
  category: CategoryFilter;
  search: string;
  sort: SortKey;
  savedOnly?: boolean;
}

export interface NewThreadInput {
  title: string;
  body: string;
  generationId: GenerationId;
  categoryId: CategoryId;
  tags: string[];
  diy?: Pick<DiyDetails, 'difficulty' | 'timeEstimate' | 'tools'>;
  marketplace?: Pick<MarketplaceDetails, 'listingType' | 'price' | 'location' | 'condition'>;
}

export interface PersistedState {
  version: 1;
  theme: Theme;
  garage: GenerationId[];
  savedThreadIds: string[];
  helpfulThreadIds: string[];
  helpfulPostIds: string[];
  userThreads: Thread[];
  userPosts: Post[];        // replies added by the viewer
  lastGeneration: GenerationFilter;
}
```

### 3.3 Persistence
- One `localStorage` key: `zline.mvp.v1`. Store `PersistedState` as JSON.
- Seed data (generations, categories, users, threads, posts) is read-only and lives in code. Never write seed data to `localStorage`.
- The visible feed = seed threads + `userThreads`. Replies = seed posts + `userPosts`.
- If saved data is missing, broken, or has another `version`, start from defaults. Do not crash.
- Defaults: theme `dark`, garage `['z34']`, empty saved and helpful lists, `lastGeneration: 'all'`.
- Add a small "Reset demo" action in the footer or Garage page. It clears `zline.mvp.v1` and reloads.

### 3.4 Store contract (Developer 2 provides, Developer 1 uses)
```ts
// src/state/ForumProvider.tsx
export interface ForumStore {
  // data
  generations: Generation[];
  categories: Category[];
  users: User[];
  getUser(id: string): User;

  // feed
  query: FeedQuery;
  setGeneration(g: GenerationFilter): void;
  setCategory(c: CategoryFilter): void;
  setSearch(s: string): void;
  setSort(s: SortKey): void;
  clearFilters(): void;
  threads: Thread[];                 // filtered + sorted result of query
  countThreads(g: GenerationFilter, c: CategoryFilter): number;

  // thread detail
  getThread(id: string): Thread | undefined;
  getPosts(threadId: string): Post[]; // oldest first, solution pinned by the view
  addThread(input: NewThreadInput): Thread;
  addReply(threadId: string, body: string): Post;

  // reactions
  toggleHelpfulThread(id: string): void;
  toggleHelpfulPost(id: string): void;
  isHelpful(kind: 'thread' | 'post', id: string): boolean;
  toggleSaved(threadId: string): void;
  isSaved(threadId: string): boolean;
  savedThreads: Thread[];

  // garage
  garage: GenerationId[];
  toggleGarage(g: GenerationId): void;

  // theme
  theme: Theme;
  toggleTheme(): void;

  // demo
  resetDemo(): void;
  toast(message: string): void;
}
export function useForum(): ForumStore;
```

Rule for parallel work: Developer 2 ships this provider with seed data first, even if the logic is simple. Until then, Developer 1 may build components with props and local mock data that match these types.

### 3.5 Interactive flows

**A. Switch generation**
1. User clicks a generation in the sidebar or a mobile chip.
2. Route changes to `/g/:generationId`. The active item turns red.
3. `GenerationSpecBanner` shows chassis, years, models, engines, thread count, and "known for" tags.
4. Feed shows only that generation. Subcategory counts update. Right panel quick specs update.
5. "All Generations" returns to the mixed feed, and cards show chassis badges.

**B. Filter, sort, search**
1. Subcategory pills filter the feed inside the current generation.
2. Sort changes order: Trending (helpful + replies, newer first), Newest, Most Helpful, Solved (only solved threads).
3. Search filters on each keystroke (debounce about 150 ms). It matches title, body, tags, chassis code, and author.
4. `ActiveFilterBar` shows the active filters with a "Clear" action.
5. No results: show `EmptyState` with "No threads match" and a "Clear filters" button.

**C. Open a thread**
1. Clicking a card opens `/t/:threadId`. Back returns to the same filtered feed.
2. The detail view adds a panel based on subcategory:
   - **DIY & Tech Guides:** badges for difficulty and time, a tools list, numbered step cards. Each step can show torque specs in monospace and a pro tip.
   - **Build Journals:** build spec card (vehicle, power, key mods) and a vertical mod timeline by date. Photo-forward header.
   - **Maintenance & Troubleshooting:** if solved, a green "Solved" card at the top with the fix and a link to the reply. The solution reply also gets a "Solution" label.
   - **Marketplace:** price (large), FS or WTB badge, location, condition, "Fits" chassis badges, status (Available / Pending / Sold), and a "Contact seller" button that shows the toast "Coming in the full site."
   - **Engine** and **Chassis:** standard thread with tags. Chassis threads show fitment tags if present (for example `18x9.5 +22`, `255/40R18`).
3. Replies list under the first post, oldest first.

**D. Reply**
1. User types in `ReplyComposer` and clicks "Post reply".
2. Empty text is blocked. The reply appears at once, authored by "me", with time "Just now".
3. Reply count on the thread increases. The reply stays after reload.

**E. Helpful and Save**
1. "Helpful" toggles on and off, and the count changes by 1.
2. "Save" toggles a bookmark icon. Saved threads appear in `/saved`, the right panel preview, and the mobile Saved tab.
3. Both states stay after reload.

**F. New Thread**
1. "New Thread" (top bar or mobile center button) opens the modal or sheet.
2. Fields: generation (required), subcategory (required), title (required, 8–120 characters), body (required), tags (optional, comma separated).
3. Extra fields by subcategory: DIY shows difficulty, time, and tools. Marketplace shows FS/WTB, price, location, and condition.
4. If the garage has one car, preselect that generation.
5. "Publish" adds the thread to the top of the feed, closes the modal, shows a toast "Thread posted", and opens the new thread. Errors show under each field.
6. The new thread stays after reload and is marked with a small "You" label.

**G. My Garage**
1. Garage selector shows the 7 generations as selectable cards.
2. User can select more than one car.
3. Selected chassis codes show in `GarageChip` in the top bar and in the sidebar.
4. "Show my cars" filters the feed to the garage generations. With one car, it jumps to that generation.
5. Garage stays after reload.

**H. Theme**
1. Toggle switches dark and light at once. Default is dark.
2. Choice stays after reload. Set `data-theme` on `<html>` before first paint to avoid a flash.

**I. Future features**
Any visible control that is not in this MVP (notifications, messages, profile, contact seller, sign in) shows the toast "Coming in the full site." No dead buttons.

### 3.6 Seed content requirements (Developer 2)
- At least **42 threads**: each of the 7 generations has at least 1 thread in each of the 6 subcategories.
- At least **3 replies** on most threads. At least 4 maintenance threads are solved, with a marked solution reply.
- At least 3 DIY guides have full steps with torque specs. At least 3 build journals have a timeline of 3 or more mods. At least 6 marketplace listings, mixing FS and WTB, with CAD and USD locations.
- At least 8 demo users with Z-style names.
- Suggested topics (from the early brief):
  - S30: triple Weber / Mikuni carb sync DIY; rear disc brake upgrade.
  - S130: L28ET turbo oil line upgrade; dash removal.
  - Z31: digital dash repair; VG30ET boost leak.
  - Z32: VG30DETT plenum pull guide; twin-turbo build journal.
  - Z33: VQ35HR oil gallery gasket; Brembo brake swap; wheel fitment.
  - Z34: CSC delete / clutch slave cylinder fix; oil cooler DIY.
  - RZ34: VR30DDTT downpipe and tune; 2027 manual NISMO discussion; NISMO build journal.
- Keep facts modest. Do not invent exact torque values unless they are well known; otherwise write "see service manual" in the spec field.
- Dates spread over the last 6 months so sorting looks real.

### 3.7 Folder structure
```
nissan-z-forum/
├─ spec.md
├─ app/                        the web app
│  ├─ index.html
│  ├─ package.json
│  ├─ tailwind.config.ts
│  ├─ public/assets/           local images only
│  └─ src/
│     ├─ main.tsx
│     ├─ App.tsx               routes
│     ├─ types/forum.ts        shared contract (section 3.2)
│     ├─ data/                 Developer 2
│     │  ├─ generations.ts
│     │  ├─ categories.ts
│     │  ├─ users.ts
│     │  ├─ threads.ts
│     │  └─ posts.ts
│     ├─ state/                Developer 2
│     │  ├─ ForumProvider.tsx
│     │  ├─ storage.ts
│     │  └─ selectors.ts       filter, search, sort
│     ├─ theme/                Developer 1 (tokens, ThemeToggle)
│     ├─ components/
│     │  ├─ layout/            AppShell, TopNav, LeftSidebar, RightPanel, MobileTabBar
│     │  ├─ feed/              GenerationSpecBanner, FeedControls, ThreadCard, EmptyState
│     │  ├─ thread/            ThreadDetailView, DiyGuidePanel, BuildJournalPanel,
│     │  │                     SolvedAnswerCard, MarketplacePanel, PostItem, ReplyComposer
│     │  ├─ modals/            NewThreadModal, GarageSelectorModal, SearchSheet
│     │  └─ ui/                Button, Pill, Badge, ChassisBadge, Modal, Toast, PhotoPlaceholder
│     ├─ pages/                HomePage, ThreadPage, SavedPage, GaragePage
│     └─ styles/globals.css
└─ QA.md                       Developer 2 checklist results
```

If the team upgrades an existing build with a different layout, keep the shared types and store contract, and map the existing files to these roles.

### 3.8 Future backend path (not in MVP)
The types above map directly to database tables later: `users`, `generations`, `categories`, `threads`, `posts`, `photos`, `reactions`, `bookmarks`, `tags`, `garage_vehicles`. Keep all data access inside `ForumProvider` so a later API can replace `localStorage` without changing components.

---

## 4. Work split

Both developers work in the same app folder. To avoid conflicts, each owns certain folders.

### 4.1 Shared first step (about 15 minutes, Developer 2 leads)
- Create the Vite + React + TypeScript + Tailwind app in `./app`.
- Add `src/types/forum.ts` exactly as in section 3.2.
- Add `ForumProvider` with the store contract in section 3.4, returning seed data.
- Add empty route pages so Developer 1 can place components.
- Tell Developer 1 when this is done.

### 4.2 Developer 1: Frontend and UI/UX
Owns: `src/theme/`, `src/components/`, `src/pages/`, `src/styles/`, `App.tsx` layout.
1. Design tokens for dark and light themes, fonts, spacing, and the theme toggle.
2. Responsive `AppShell`: 3-column desktop, tablet, and mobile with bottom tab bar.
3. `TopNav`, `BrandLogo` (ZLINE), `LeftSidebar`, `GenerationList`, `GenerationChips`, `CategoryList`.
4. `GenerationSpecBanner`, `FeedControls`, `CategoryPills`, `SortSelect`, `ActiveFilterBar`.
5. `ThreadCard` with badges, chassis badge, photo or placeholder, and stats. `EmptyState`.
6. `ThreadDetailView` and the four subcategory panels: DIY, Build Journal, Solved, Marketplace.
7. `PostItem`, `ReplyComposer`, `ReactionBar`.
8. `NewThreadModal` (sheet on mobile), `GarageSelectorModal`, `MyGaragePanel`, `GarageChip`.
9. `RightPanel`, `SavedPage`, `GaragePage`, toasts.
10. Visual polish: hover and focus states, transitions, keyboard access, readable contrast in both themes.
11. Connect components to `useForum()` for data and actions.

### 4.3 Developer 2: Data, state, seed content, QA
Owns: `src/types/`, `src/data/`, `src/state/`, `QA.md`.
1. Shared types and the `ForumProvider` contract.
2. Generation and category data from section 2.
3. Seed users, threads, and posts that meet section 3.6.
4. Filter, search, and sort logic (`selectors.ts`), including chassis code and tag matching.
5. Actions: add thread, add reply, helpful, save, garage, theme, reset demo.
6. `localStorage` persistence with safe loading and version check.
7. Route query sync for search and sort, if Developer 1 does not cover it. Agree early.
8. Build check: `npm run build` passes with no TypeScript errors.
9. Run the QA checklist below on desktop and mobile widths, fix data and state bugs, and send UI bugs to Developer 1.
10. Help publish the live preview link, as Chief of Staff decides.

### 4.4 QA checklist (Developer 2)
Build and basics
- [ ] `npm run build` passes with no TypeScript errors.
- [ ] No errors in the browser console on any route.
- [ ] Page loads in dark mode by default, with no light flash.

Generations
- [ ] All 7 generations plus "All Generations" appear with correct chassis code, models, and years.
- [ ] Clicking each generation filters the feed and updates the spec banner and counts.
- [ ] In "All Generations", each card shows its chassis badge.

Subcategories, sort, search
- [ ] All 6 subcategories plus "All Posts" filter correctly, alone and with a generation.
- [ ] Each sort option (Trending, Newest, Most Helpful, Solved) changes the order correctly.
- [ ] Search matches title, body, tag, chassis code (for example "Z32"), and author, as the user types.
- [ ] "Clear filters" resets generation, subcategory, search, and sort.
- [ ] A search with no results shows the empty state.

Thread detail
- [ ] DIY thread shows difficulty, time, tools, steps, and torque specs.
- [ ] Build journal shows the spec card and mod timeline.
- [ ] Solved maintenance thread shows the green Solved card and marks the solution reply.
- [ ] Marketplace thread shows price, FS/WTB, location, condition, fits, and status.
- [ ] Back button returns to the same filtered feed.

Replies, reactions, saved
- [ ] A reply appears at once, and an empty reply is blocked.
- [ ] Helpful toggles on and off and updates the count.
- [ ] Save toggles, and saved threads show on `/saved`, in the right panel, and in the mobile Saved tab.

New Thread
- [ ] Modal opens from the top bar and from the mobile center button.
- [ ] Required fields are checked, with clear error messages.
- [ ] DIY and Marketplace fields appear only for those subcategories.
- [ ] A published thread appears at the top of the feed and opens correctly.

My Garage
- [ ] User can select and unselect several generations.
- [ ] Garage chassis codes show in the top bar and sidebar.
- [ ] "Show my cars" filters the feed to garage generations.

Persistence
- [ ] After reload, these stay: new threads, replies, helpful, saved, garage, theme, last generation.
- [ ] "Reset demo" clears user changes and restores the seed view.
- [ ] Broken `localStorage` data does not crash the app.

Theme and responsive
- [ ] Light and dark modes both have readable text and visible focus states.
- [ ] Desktop (1440 px), tablet (900 px), and mobile (390 px) layouts have no horizontal scroll.
- [ ] Mobile bottom tab bar works: Home, Search, New, Saved, Garage.
- [ ] Every visible button either works or shows the "Coming in the full site" toast.

Content
- [ ] At least 42 seed threads, covering every generation and subcategory pair.
- [ ] No broken images. Placeholders look intentional.
- [ ] No leftover template text.

### 4.5 Milestones
1. **M1:** shared types, provider, app shell. Both developers unblocked.
2. **M2:** feed with generation switcher, filters, search, and seed content.
3. **M3:** thread detail panels, replies, helpful, save.
4. **M4:** New Thread, My Garage, theme, persistence.
5. **M5:** QA pass on desktop and mobile, then live preview link for the owner.

### 4.6 Open choices (Chief of Staff can decide)
- Brand name: ZLINE is proposed. No need to ask the owner before the preview.
- Hosting for the preview link: use whatever publish tool the team has.
