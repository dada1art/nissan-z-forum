import type {
  CategoryId,
  GenerationFilter,
  GenerationId,
  PersistedState,
  Post,
  Theme,
  Thread,
} from '../types/forum';

/** The single localStorage key for ZLINE MVP state (spec section 3.3). */
export const STORAGE_KEY = 'zline.mvp.v1';

export const GENERATION_IDS: readonly GenerationId[] = ['s30', 's130', 'z31', 'z32', 'z33', 'z34', 'rz34'];
export const CATEGORY_IDS: readonly CategoryId[] = ['diy', 'builds', 'engine', 'chassis', 'maintenance', 'marketplace'];

export function isGenerationId(value: unknown): value is GenerationId {
  return typeof value === 'string' && (GENERATION_IDS as readonly string[]).includes(value);
}

export function isGenerationFilter(value: unknown): value is GenerationFilter {
  return value === 'all' || isGenerationId(value);
}

export function isCategoryId(value: unknown): value is CategoryId {
  return typeof value === 'string' && (CATEGORY_IDS as readonly string[]).includes(value);
}

/** Defaults from spec section 3.3. */
export function defaultPersistedState(): PersistedState {
  return {
    version: 1,
    theme: 'dark',
    garage: ['z34'],
    savedThreadIds: [],
    helpfulThreadIds: [],
    helpfulPostIds: [],
    userThreads: [],
    userPosts: [],
    lastGeneration: 'all',
  };
}

function getStorage(): Storage | null {
  try {
    if (typeof window === 'undefined' || !window.localStorage) return null;
    return window.localStorage;
  } catch {
    return null; // storage blocked (private mode, security settings)
  }
}

function stringArray(value: unknown): string[] {
  if (!Array.isArray(value)) return [];
  return Array.from(new Set(value.filter((v): v is string => typeof v === 'string')));
}

function isThreadShape(value: unknown): value is Thread {
  if (!value || typeof value !== 'object') return false;
  const t = value as Record<string, unknown>;
  return (
    typeof t.id === 'string' &&
    typeof t.title === 'string' &&
    typeof t.body === 'string' &&
    typeof t.authorId === 'string' &&
    isGenerationId(t.generationId) &&
    isCategoryId(t.categoryId) &&
    typeof t.createdAt === 'string'
  );
}

function isPostShape(value: unknown): value is Post {
  if (!value || typeof value !== 'object') return false;
  const p = value as Record<string, unknown>;
  return (
    typeof p.id === 'string' &&
    typeof p.threadId === 'string' &&
    typeof p.authorId === 'string' &&
    typeof p.body === 'string' &&
    typeof p.createdAt === 'string'
  );
}

/**
 * Turn unknown parsed JSON into a valid PersistedState.
 * Returns defaults if the data is not an object or has another version.
 * Bad fields inside a version 1 object fall back to their default one by one.
 */
export function sanitizePersistedState(raw: unknown): PersistedState {
  const defaults = defaultPersistedState();
  if (!raw || typeof raw !== 'object') return defaults;
  const s = raw as Record<string, unknown>;
  if (s.version !== 1) return defaults;

  const theme: Theme = s.theme === 'light' || s.theme === 'dark' ? s.theme : defaults.theme;
  const garage = Array.isArray(s.garage) ? s.garage.filter(isGenerationId) : defaults.garage;

  return {
    version: 1,
    theme,
    garage: Array.from(new Set(garage)),
    savedThreadIds: stringArray(s.savedThreadIds),
    helpfulThreadIds: stringArray(s.helpfulThreadIds),
    helpfulPostIds: stringArray(s.helpfulPostIds),
    userThreads: Array.isArray(s.userThreads) ? s.userThreads.filter(isThreadShape) : [],
    userPosts: Array.isArray(s.userPosts) ? s.userPosts.filter(isPostShape) : [],
    lastGeneration: isGenerationFilter(s.lastGeneration) ? s.lastGeneration : defaults.lastGeneration,
  };
}

/** Load saved state. Never throws. Missing, broken, or wrong-version data gives defaults. */
export function loadState(): PersistedState {
  const storage = getStorage();
  if (!storage) return defaultPersistedState();
  try {
    const raw = storage.getItem(STORAGE_KEY);
    if (!raw) return defaultPersistedState();
    return sanitizePersistedState(JSON.parse(raw));
  } catch {
    return defaultPersistedState();
  }
}

/** Save state. Never throws. Returns false if storage is unavailable or full. */
export function saveState(state: PersistedState): boolean {
  const storage = getStorage();
  if (!storage) return false;
  try {
    storage.setItem(STORAGE_KEY, JSON.stringify({ ...state, version: 1 }));
    return true;
  } catch {
    return false;
  }
}

/** Remove saved state (used by "Reset demo"). Never throws. */
export function clearState(): void {
  const storage = getStorage();
  if (!storage) return;
  try {
    storage.removeItem(STORAGE_KEY);
  } catch {
    /* ignore */
  }
}

/** Clear saved state and return fresh defaults. */
export function resetToSeed(): PersistedState {
  clearState();
  return defaultPersistedState();
}
