import type {
  CategoryFilter,
  FeedQuery,
  Generation,
  GenerationFilter,
  GenerationId,
  Post,
  SortKey,
  Thread,
  User,
} from '../types/forum';

export interface SelectorData {
  generations: Generation[];
  users: User[];
}

function time(iso: string): number {
  const t = Date.parse(iso);
  return Number.isNaN(t) ? 0 : t;
}

function newestFirst(a: Thread, b: Thread): number {
  return time(b.createdAt) - time(a.createdAt);
}

/** Lowercase and trim. */
export function normalize(text: string): string {
  return text.toLowerCase().trim();
}

/** Threads for one generation, or all threads when generation is "all". */
export function filterByGeneration(threads: Thread[], generation: GenerationFilter): Thread[] {
  if (generation === 'all') return threads;
  return threads.filter((t) => t.generationId === generation);
}

/** Threads in one subcategory, or all threads when category is "all". */
export function filterByCategory(threads: Thread[], category: CategoryFilter): Thread[] {
  if (category === 'all') return threads;
  return threads.filter((t) => t.categoryId === category);
}

/**
 * Search title, body, tags, chassis code (and model names), and author name.
 * Every word in the query must match somewhere.
 */
export function searchThreads(threads: Thread[], query: string, data: SelectorData): Thread[] {
  const q = normalize(query);
  if (!q) return threads;
  const words = q.split(/\s+/);
  const chassisById = new Map(data.generations.map((g) => [g.id, [g.chassis, g.id, ...g.models].join(' ')]));
  const nameById = new Map(data.users.map((u) => [u.id, u.username]));

  return threads.filter((t) => {
    const haystack = normalize(
      [
        t.title,
        t.body,
        t.tags.join(' '),
        chassisById.get(t.generationId) ?? t.generationId,
        nameById.get(t.authorId) ?? t.authorId,
        t.marketplace ? t.marketplace.location + ' ' + t.marketplace.listingType : '',
        t.build ? t.build.vehicleLabel : '',
      ].join(' '),
    );
    return words.every((w) => haystack.includes(w));
  });
}

/** Trending score: helpful + replies. */
export function trendingScore(t: Thread): number {
  return t.helpfulCount + t.replyCount;
}

/**
 * Sort threads. "solved" keeps only solved threads, newest first.
 * "trending" sorts by helpful + replies, then newer first.
 */
export function sortThreads(threads: Thread[], sort: SortKey): Thread[] {
  // Threads the viewer published stay at the top (newest first), so a new thread
  // appears at the top of the feed as spec section 3.5 F.5 requires.
  const own = threads.filter((t) => t.isUserCreated).sort(newestFirst);
  const list = threads.filter((t) => !t.isUserCreated);
  switch (sort) {
    case 'newest':
      return [...own, ...list.sort(newestFirst)];
    case 'helpful':
      return [...own, ...list.sort((a, b) => b.helpfulCount - a.helpfulCount || newestFirst(a, b))];
    case 'solved':
      return [...own.filter((t) => t.isSolved), ...list.filter((t) => t.isSolved).sort(newestFirst)];
    case 'trending':
    default:
      return [...own, ...list.sort((a, b) => trendingScore(b) - trendingScore(a) || newestFirst(a, b))];
  }
}

/** Apply generation, subcategory, search, savedOnly, and sort. */
export function selectFeed(
  threads: Thread[],
  query: FeedQuery,
  data: SelectorData,
  savedThreadIds: string[] = [],
): Thread[] {
  let list = filterByGeneration(threads, query.generation);
  list = filterByCategory(list, query.category);
  list = searchThreads(list, query.search, data);
  if (query.savedOnly) {
    const saved = new Set(savedThreadIds);
    list = list.filter((t) => saved.has(t.id));
  }
  return sortThreads(list, query.sort);
}

/** Count threads for a generation and subcategory pair. */
export function countThreads(threads: Thread[], generation: GenerationFilter, category: CategoryFilter): number {
  return filterByCategory(filterByGeneration(threads, generation), category).length;
}

/** Thread counts for each generation id, plus "all". */
export function countByGeneration(threads: Thread[]): Record<GenerationFilter, number> {
  const counts = { all: threads.length, s30: 0, s130: 0, z31: 0, z32: 0, z33: 0, z34: 0, rz34: 0 } as Record<
    GenerationFilter,
    number
  >;
  for (const t of threads) counts[t.generationId] += 1;
  return counts;
}

/** Thread counts for each subcategory inside one generation (or all), plus "all". */
export function countByCategory(threads: Thread[], generation: GenerationFilter): Record<CategoryFilter, number> {
  const scoped = filterByGeneration(threads, generation);
  const counts = { all: scoped.length, diy: 0, builds: 0, engine: 0, chassis: 0, maintenance: 0, marketplace: 0 } as Record<
    CategoryFilter,
    number
  >;
  for (const t of scoped) counts[t.categoryId] += 1;
  return counts;
}

/** Saved threads, most recently saved first. */
export function getSavedThreads(threads: Thread[], savedThreadIds: string[]): Thread[] {
  const byId = new Map(threads.map((t) => [t.id, t]));
  return [...savedThreadIds]
    .reverse()
    .map((id) => byId.get(id))
    .filter((t): t is Thread => Boolean(t));
}

/** Top trending threads, optionally inside one generation. */
export function getTrendingThreads(threads: Thread[], limit = 5, generation: GenerationFilter = 'all'): Thread[] {
  return sortThreads(filterByGeneration(threads, generation), 'trending').slice(0, limit);
}

/** Threads for the cars in My Garage. An empty garage returns no threads. */
export function getGarageThreads(threads: Thread[], garage: GenerationId[]): Thread[] {
  const set = new Set(garage);
  return threads.filter((t) => set.has(t.generationId));
}

/** Replies for a thread, oldest first. */
export function getThreadPosts(posts: Post[], threadId: string): Post[] {
  return posts.filter((p) => p.threadId === threadId).sort((a, b) => time(a.createdAt) - time(b.createdAt));
}

/** Number of replies per thread id. */
export function replyCounts(posts: Post[]): Map<string, number> {
  const counts = new Map<string, number>();
  for (const p of posts) counts.set(p.threadId, (counts.get(p.threadId) ?? 0) + 1);
  return counts;
}
