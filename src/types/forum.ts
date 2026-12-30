// Shared data contract for ZLINE (spec section 3.2).
// Both developers import from this file. Do not copy or change the shapes
// without telling the other developer.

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
