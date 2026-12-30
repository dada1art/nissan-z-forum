import { useEffect } from 'react';
import { Link, useParams, useSearchParams } from 'react-router-dom';
import { useForum } from '../state/ForumProvider';
import { isCategoryId, isGenerationFilter } from '../state/storage';
import type { SortKey } from '../types/forum';
import { FeedControls } from '../components/feed/FeedControls';
import { GenerationSpecBanner } from '../components/feed/GenerationSpecBanner';
import { ThreadFeed } from '../components/feed/ThreadFeed';
import { EmptyState } from '../components/feed/EmptyState';

const SORTS: SortKey[] = ['trending', 'newest', 'helpful', 'solved'];

/**
 * Feed for "/", "/g/:generationId", "/g/:generationId/:categoryId", and "/c/:categoryId".
 * Syncs the route and ?q=&sort= query string into the store.
 */
export function HomePage() {
  const params = useParams();
  const [searchParams] = useSearchParams();
  const { setGeneration, setCategory, setSearch, setSort, threads } = useForum();

  const generation = params.generationId ?? 'all';
  const category = params.categoryId ?? 'all';
  const q = searchParams.get('q') ?? '';
  const sortParam = searchParams.get('sort');

  useEffect(() => {
    setGeneration(isGenerationFilter(generation) ? generation : 'all');
  }, [generation, setGeneration]);

  useEffect(() => {
    setCategory(isCategoryId(category) ? category : 'all');
  }, [category, setCategory]);

  useEffect(() => {
    setSearch(q);
  }, [q, setSearch]);

  useEffect(() => {
    setSort(SORTS.includes(sortParam as SortKey) ? (sortParam as SortKey) : 'trending');
  }, [sortParam, setSort]);

  const badRoute =
    (params.generationId !== undefined && !isGenerationFilter(params.generationId)) ||
    (params.categoryId !== undefined && !isCategoryId(params.categoryId));

  if (badRoute) {
    return (
      <EmptyState
        title="Unknown generation or subcategory"
        message="That page does not exist. Go back to the full feed."
        action={
          <Link to="/" className="btn btn-secondary">
            All Generations
          </Link>
        }
      />
    );
  }

  return (
    <>
      <GenerationSpecBanner />
      <FeedControls resultCount={threads.length} />
      <ThreadFeed threads={threads} />
    </>
  );
}
