import { Link } from 'react-router-dom';
import { Bookmark } from 'lucide-react';
import { useForum } from '../state/ForumProvider';
import { plural } from '../lib/format';
import { EmptyState } from '../components/feed/EmptyState';
import { ThreadCard } from '../components/feed/ThreadCard';

/** Saved threads for "/saved". */
export function SavedPage() {
  const { savedThreads } = useForum();
  return (
    <>
      <div className="page-head">
        <div>
          <h1>Saved</h1>
          <p>{savedThreads.length ? plural(savedThreads.length, 'saved thread') : 'Threads you save appear here.'}</p>
        </div>
      </div>
      {savedThreads.length === 0 ? (
        <EmptyState
          icon={<Bookmark size={26} aria-hidden="true" />}
          title="No saved threads yet"
          message="Tap Save on any thread to keep it here for later."
          action={
            <Link to="/" className="btn btn-secondary">
              Browse the feed
            </Link>
          }
        />
      ) : (
        <div className="feed" data-testid="saved-feed">
          {savedThreads.map((t) => (
            <ThreadCard key={t.id} thread={t} />
          ))}
        </div>
      )}
    </>
  );
}
