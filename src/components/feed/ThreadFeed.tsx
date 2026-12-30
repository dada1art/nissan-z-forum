import { useNavigate } from 'react-router-dom';
import { useForum } from '../../state/ForumProvider';
import type { Thread } from '../../types/forum';
import { EmptyState } from './EmptyState';
import { ThreadCard } from './ThreadCard';

export function ThreadFeed({ threads, showChassis }: { threads: Thread[]; showChassis?: boolean }) {
  const { query, garageOnly } = useForum();
  const navigate = useNavigate();
  if (threads.length === 0) {
    return (
      <EmptyState
        action={
          <button type="button" className="btn btn-secondary" onClick={() => navigate('/')}>
            Clear filters
          </button>
        }
      />
    );
  }
  const chassisVisible = showChassis ?? (query.generation === 'all' || garageOnly);
  return (
    <div className="feed" data-testid="feed">
      {threads.map((t) => (
        <ThreadCard key={t.id} thread={t} showChassis={chassisVisible} />
      ))}
    </div>
  );
}
