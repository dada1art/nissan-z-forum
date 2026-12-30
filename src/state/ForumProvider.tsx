import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from 'react';
import type {
  CategoryFilter,
  Category,
  FeedQuery,
  Generation,
  GenerationFilter,
  GenerationId,
  NewThreadInput,
  PersistedState,
  Post,
  SortKey,
  Theme,
  Thread,
  ThreadType,
  User,
} from '../types/forum';
import { generations } from '../data/generations';
import { categories } from '../data/categories';
import { users, userById, CURRENT_USER_ID } from '../data/users';
import { seedThreads } from '../data/threads';
import { seedPosts } from '../data/posts';
import { clearState, loadState, saveState } from './storage';
import { countThreads as countThreadsIn, getSavedThreads, getThreadPosts, replyCounts, selectFeed } from './selectors';

/** Store contract from spec section 3.4, plus a few read-only extras for the UI. */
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
  threads: Thread[]; // filtered + sorted result of query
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

  // extras (not in the spec contract, safe for Developer 1 to use or ignore)
  /** Every visible thread (seed + user created), with live reply and helpful counts. */
  allThreads: Thread[];
  /** Every visible reply (seed + viewer replies), with live helpful counts. */
  allPosts: Post[];
  currentUser: User;
  lastGeneration: GenerationFilter;
  /** Show only threads for the cars in My Garage. */
  setGarageOnly(on: boolean): void;
  garageOnly: boolean;
  /** Mark a reply as the solution of a maintenance thread. Only the thread author ("me" for own threads) should see this. */
  markSolution(threadId: string, postId: string): void;
  /** Remove the solved mark from a thread. */
  unmarkSolution(threadId: string): void;
  /** Current toast message, or null. Render it in ToastHost. */
  toastMessage: string | null;
  dismissToast(): void;
}

const ForumContext = createContext<ForumStore | null>(null);

const DEFAULT_QUERY: FeedQuery = { generation: 'all', category: 'all', search: '', sort: 'trending' };

/** Extra state kept in the same localStorage record. Unknown to the spec type, ignored by older readers. */
interface SolutionOverrides {
  /** threadId -> solution post id, or null when the viewer unmarked a seed solution. */
  solutionOverrides?: Record<string, string | null>;
}

type StoredState = PersistedState & SolutionOverrides;

function readOverrides(): Record<string, string | null> {
  try {
    const raw = window.localStorage.getItem('zline.mvp.v1');
    if (!raw) return {};
    const parsed = JSON.parse(raw) as StoredState;
    if (!parsed || parsed.version !== 1 || !parsed.solutionOverrides || typeof parsed.solutionOverrides !== 'object') {
      return {};
    }
    const out: Record<string, string | null> = {};
    for (const [k, v] of Object.entries(parsed.solutionOverrides)) {
      if (typeof v === 'string' || v === null) out[k] = v;
    }
    return out;
  } catch {
    return {};
  }
}

function newId(prefix: string): string {
  return prefix + '-' + Date.now().toString(36) + '-' + Math.random().toString(36).slice(2, 7);
}

function threadTypeFor(input: NewThreadInput): ThreadType {
  switch (input.categoryId) {
    case 'diy':
      return 'diy';
    case 'builds':
      return 'build';
    case 'maintenance':
      return 'question';
    case 'marketplace':
      return input.marketplace?.listingType === 'WTB' ? 'wtb' : 'fs';
    default:
      return 'discussion';
  }
}

function toggleInList(list: string[], id: string): string[] {
  return list.includes(id) ? list.filter((x) => x !== id) : [...list, id];
}

export function ForumProvider({ children }: { children: ReactNode }) {
  const [persisted, setPersisted] = useState<PersistedState>(() => loadState());
  const [solutionOverrides, setSolutionOverrides] = useState<Record<string, string | null>>(() =>
    typeof window === 'undefined' ? {} : readOverrides(),
  );
  const [query, setQuery] = useState<FeedQuery>(() => ({ ...DEFAULT_QUERY, generation: loadState().lastGeneration }));
  const [garageOnly, setGarageOnlyState] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const toastTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  // Save whenever persisted state or solution overrides change.
  useEffect(() => {
    const toStore: StoredState = { ...persisted, solutionOverrides };
    saveState(toStore);
  }, [persisted, solutionOverrides]);

  // Apply theme to <html data-theme>.
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', persisted.theme);
  }, [persisted.theme]);

  useEffect(() => () => {
    if (toastTimer.current) clearTimeout(toastTimer.current);
  }, []);

  const helpfulThreads = useMemo(() => new Set(persisted.helpfulThreadIds), [persisted.helpfulThreadIds]);
  const helpfulPosts = useMemo(() => new Set(persisted.helpfulPostIds), [persisted.helpfulPostIds]);

  const allPosts = useMemo<Post[]>(() => {
    return [...seedPosts, ...persisted.userPosts].map((p) =>
      helpfulPosts.has(p.id) ? { ...p, helpfulCount: p.helpfulCount + 1 } : p,
    );
  }, [persisted.userPosts, helpfulPosts]);

  const allThreads = useMemo<Thread[]>(() => {
    const counts = replyCounts([...seedPosts, ...persisted.userPosts]);
    const merged = [...persisted.userThreads, ...seedThreads];
    return merged.map((t) => {
      let next: Thread = {
        ...t,
        replyCount: counts.get(t.id) ?? 0,
        helpfulCount: t.helpfulCount + (helpfulThreads.has(t.id) ? 1 : 0),
      };
      if (Object.prototype.hasOwnProperty.call(solutionOverrides, t.id)) {
        const override = solutionOverrides[t.id];
        next = override
          ? { ...next, isSolved: true, solutionPostId: override }
          : { ...next, isSolved: false, solutionPostId: undefined };
      }
      return next;
    });
  }, [persisted.userThreads, persisted.userPosts, helpfulThreads, solutionOverrides]);

  const selectorData = useMemo(() => ({ generations, users }), []);

  const threads = useMemo(() => {
    let result = selectFeed(allThreads, query, selectorData, persisted.savedThreadIds);
    if (garageOnly) {
      const set = new Set(persisted.garage);
      result = result.filter((t) => set.has(t.generationId));
    }
    return result;
  }, [allThreads, query, selectorData, persisted.savedThreadIds, garageOnly, persisted.garage]);

  const savedThreads = useMemo(
    () => getSavedThreads(allThreads, persisted.savedThreadIds),
    [allThreads, persisted.savedThreadIds],
  );

  const getUser = useCallback((id: string): User => {
    return (
      userById[id] ?? {
        id,
        username: 'Unknown member',
        avatarColor: '#9AA1AD',
        joinedYear: 2026,
        garage: [],
      }
    );
  }, []);

  const setGeneration = useCallback((g: GenerationFilter) => {
    setQuery((q) => ({ ...q, generation: g }));
    setGarageOnlyState(false);
    setPersisted((p) => (p.lastGeneration === g ? p : { ...p, lastGeneration: g }));
  }, []);

  const setCategory = useCallback((c: CategoryFilter) => setQuery((q) => ({ ...q, category: c })), []);
  const setSearch = useCallback((s: string) => setQuery((q) => ({ ...q, search: s })), []);
  const setSort = useCallback((s: SortKey) => setQuery((q) => ({ ...q, sort: s })), []);
  const clearFilters = useCallback(() => {
    setQuery({ ...DEFAULT_QUERY });
    setGarageOnlyState(false);
    setPersisted((p) => ({ ...p, lastGeneration: 'all' }));
  }, []);

  const countThreads = useCallback(
    (g: GenerationFilter, c: CategoryFilter) => countThreadsIn(allThreads, g, c),
    [allThreads],
  );

  const getThread = useCallback((id: string) => allThreads.find((t) => t.id === id), [allThreads]);
  const getPosts = useCallback(
    (threadId: string) => {
      const thread = allThreads.find((t) => t.id === threadId);
      const solutionId = thread?.isSolved ? thread.solutionPostId : undefined;
      // Keep the "Solution" label on replies in sync with the thread, including viewer changes.
      return getThreadPosts(allPosts, threadId).map((p) => ({ ...p, isSolution: solutionId === p.id }));
    },
    [allPosts, allThreads],
  );

  const addThread = useCallback((input: NewThreadInput): Thread => {
    const now = new Date().toISOString();
    const thread: Thread = {
      id: newId('t-user'),
      title: input.title.trim(),
      body: input.body.trim(),
      authorId: CURRENT_USER_ID,
      generationId: input.generationId,
      categoryId: input.categoryId,
      type: threadTypeFor(input),
      tags: input.tags.map((t) => t.trim()).filter(Boolean),
      createdAt: now,
      updatedAt: now,
      viewCount: 0,
      replyCount: 0,
      helpfulCount: 0,
      isUserCreated: true,
    };
    if (input.categoryId === 'diy' && input.diy) {
      thread.diy = { ...input.diy, steps: [] };
    }
    if (input.categoryId === 'marketplace' && input.marketplace) {
      thread.marketplace = {
        ...input.marketplace,
        currency: 'CAD',
        fits: [input.generationId],
        status: 'available',
      };
    }
    setPersisted((p) => ({ ...p, userThreads: [thread, ...p.userThreads] }));
    return thread;
  }, []);

  const addReply = useCallback((threadId: string, body: string): Post => {
    const post: Post = {
      id: newId('p-user'),
      threadId,
      authorId: CURRENT_USER_ID,
      body: body.trim(),
      createdAt: new Date().toISOString(),
      helpfulCount: 0,
    };
    if (!post.body) return post; // empty replies are blocked; nothing is stored
    setPersisted((p) => ({ ...p, userPosts: [...p.userPosts, post] }));
    return post;
  }, []);

  const toggleHelpfulThread = useCallback((id: string) => {
    setPersisted((p) => ({ ...p, helpfulThreadIds: toggleInList(p.helpfulThreadIds, id) }));
  }, []);
  const toggleHelpfulPost = useCallback((id: string) => {
    setPersisted((p) => ({ ...p, helpfulPostIds: toggleInList(p.helpfulPostIds, id) }));
  }, []);
  const isHelpful = useCallback(
    (kind: 'thread' | 'post', id: string) => (kind === 'thread' ? helpfulThreads.has(id) : helpfulPosts.has(id)),
    [helpfulThreads, helpfulPosts],
  );

  const toggleSaved = useCallback((threadId: string) => {
    setPersisted((p) => ({ ...p, savedThreadIds: toggleInList(p.savedThreadIds, threadId) }));
  }, []);
  const isSaved = useCallback((threadId: string) => persisted.savedThreadIds.includes(threadId), [persisted.savedThreadIds]);

  const toggleGarage = useCallback((g: GenerationId) => {
    setPersisted((p) => ({
      ...p,
      garage: p.garage.includes(g) ? p.garage.filter((x) => x !== g) : [...p.garage, g],
    }));
  }, []);

  const toggleTheme = useCallback(() => {
    setPersisted((p) => ({ ...p, theme: p.theme === 'dark' ? 'light' : 'dark' }));
  }, []);

  const markSolution = useCallback((threadId: string, postId: string) => {
    setSolutionOverrides((o) => ({ ...o, [threadId]: postId }));
  }, []);
  const unmarkSolution = useCallback((threadId: string) => {
    setSolutionOverrides((o) => ({ ...o, [threadId]: null }));
  }, []);

  const resetDemo = useCallback(() => {
    clearState();
    setPersisted(loadState());
    setSolutionOverrides({});
    setQuery({ ...DEFAULT_QUERY });
    setGarageOnlyState(false);
    if (typeof window !== 'undefined') window.location.reload();
  }, []);

  const dismissToast = useCallback(() => setToastMessage(null), []);
  const toast = useCallback((message: string) => {
    setToastMessage(message);
    if (toastTimer.current) clearTimeout(toastTimer.current);
    toastTimer.current = setTimeout(() => setToastMessage(null), 2500);
  }, []);

  const setGarageOnly = useCallback((on: boolean) => setGarageOnlyState(on), []);

  const value = useMemo<ForumStore>(
    () => ({
      generations,
      categories,
      users,
      getUser,
      query,
      setGeneration,
      setCategory,
      setSearch,
      setSort,
      clearFilters,
      threads,
      countThreads,
      getThread,
      getPosts,
      addThread,
      addReply,
      toggleHelpfulThread,
      toggleHelpfulPost,
      isHelpful,
      toggleSaved,
      isSaved,
      savedThreads,
      garage: persisted.garage,
      toggleGarage,
      theme: persisted.theme,
      toggleTheme,
      resetDemo,
      toast,
      allThreads,
      allPosts,
      currentUser: getUser(CURRENT_USER_ID),
      lastGeneration: persisted.lastGeneration,
      setGarageOnly,
      garageOnly,
      markSolution,
      unmarkSolution,
      toastMessage,
      dismissToast,
    }),
    [
      getUser,
      query,
      setGeneration,
      setCategory,
      setSearch,
      setSort,
      clearFilters,
      threads,
      countThreads,
      getThread,
      getPosts,
      addThread,
      addReply,
      toggleHelpfulThread,
      toggleHelpfulPost,
      isHelpful,
      toggleSaved,
      isSaved,
      savedThreads,
      persisted.garage,
      persisted.theme,
      persisted.lastGeneration,
      toggleGarage,
      toggleTheme,
      resetDemo,
      toast,
      allThreads,
      allPosts,
      setGarageOnly,
      garageOnly,
      markSolution,
      unmarkSolution,
      toastMessage,
      dismissToast,
    ],
  );

  return <ForumContext.Provider value={value}>{children}</ForumContext.Provider>;
}

export function useForum(): ForumStore {
  const ctx = useContext(ForumContext);
  if (!ctx) throw new Error('useForum must be used inside <ForumProvider>.');
  return ctx;
}
