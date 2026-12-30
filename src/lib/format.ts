import type { CategoryFilter, CategoryId, GenerationFilter, GenerationId, SortKey, Thread, ThreadType } from '../types/forum';

/** Build a feed path from a generation and subcategory (spec section 2.4). */
export function feedPath(generation: GenerationFilter, category: CategoryFilter): string {
  if (generation === 'all' && category === 'all') return '/';
  if (generation === 'all') return '/c/' + category;
  if (category === 'all') return '/g/' + generation;
  return '/g/' + generation + '/' + category;
}

/** Add ?q= and ?sort= to a path when they are not the defaults. */
export function withQuery(path: string, search: string, sort: SortKey): string {
  const params = new URLSearchParams();
  if (search.trim()) params.set('q', search.trim());
  if (sort !== 'trending') params.set('sort', sort);
  const qs = params.toString();
  return qs ? path + '?' + qs : path;
}

const LAST_FEED_KEY = 'zline.lastFeed';

export function rememberFeed(url: string): void {
  try {
    sessionStorage.setItem(LAST_FEED_KEY, url);
  } catch {
    /* ignore */
  }
}

export function recallFeed(): string {
  try {
    return sessionStorage.getItem(LAST_FEED_KEY) || '/';
  } catch {
    return '/';
  }
}

export function isFeedPath(pathname: string): boolean {
  return pathname === '/' || pathname.startsWith('/g/') || pathname.startsWith('/c/');
}

/** "Just now", "5m", "3h", "2d", "4w", or a short date. */
export function timeAgo(iso: string, now = Date.now()): string {
  const t = Date.parse(iso);
  if (Number.isNaN(t)) return '';
  const diff = Math.max(0, now - t);
  const min = Math.floor(diff / 60000);
  if (min < 1) return 'Just now';
  if (min < 60) return min + 'm ago';
  const h = Math.floor(min / 60);
  if (h < 24) return h + 'h ago';
  const d = Math.floor(h / 24);
  if (d < 7) return d + 'd ago';
  const w = Math.floor(d / 7);
  if (w < 9) return w + 'w ago';
  return new Date(t).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
}

export function formatDate(iso: string): string {
  const t = Date.parse(iso);
  if (Number.isNaN(t)) return iso;
  return new Date(t).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric', timeZone: 'UTC' });
}

export function compactNumber(n: number): string {
  if (n >= 1000) return (n / 1000).toFixed(n >= 10000 ? 0 : 1).replace(/\.0$/, '') + 'k';
  return String(n);
}

export function formatPrice(price: number | null, currency: 'USD' | 'CAD'): string {
  if (price === null) return 'Make offer';
  return '$' + price.toLocaleString('en-US') + ' ' + currency;
}

export function typeLabel(type: ThreadType, isSolved?: boolean): string {
  if (isSolved) return 'Solved';
  switch (type) {
    case 'diy':
      return 'DIY Guide';
    case 'build':
      return 'Build Log';
    case 'question':
      return 'Question';
    case 'fs':
      return 'For Sale';
    case 'wtb':
      return 'Wanted';
    default:
      return 'Discussion';
  }
}

export function typeBadgeClass(type: ThreadType, isSolved?: boolean): string {
  if (isSolved) return 'badge badge-solved';
  switch (type) {
    case 'diy':
      return 'badge badge-diy';
    case 'build':
      return 'badge badge-build';
    case 'question':
      return 'badge badge-question';
    case 'fs':
      return 'badge badge-fs';
    case 'wtb':
      return 'badge badge-wtb';
    default:
      return 'badge';
  }
}

export function plural(n: number, one: string, many = one + 's'): string {
  return n + ' ' + (n === 1 ? one : many);
}

export const SORT_LABELS: Record<SortKey, string> = {
  trending: 'Trending',
  newest: 'Newest',
  helpful: 'Most Helpful',
  solved: 'Solved',
};

export const GENERATION_IDS: readonly GenerationId[] = ['s30', 's130', 'z31', 'z32', 'z33', 'z34', 'rz34'];
export const CATEGORY_IDS: readonly CategoryId[] = ['diy', 'builds', 'engine', 'chassis', 'maintenance', 'marketplace'];

export function threadHue(thread: Thread, fallback: number): number {
  const h = thread.photos?.find((p) => typeof p.placeholderHue === 'number')?.placeholderHue;
  return typeof h === 'number' ? h : fallback;
}
