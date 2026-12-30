import { CheckCircle2, Pin } from 'lucide-react';
import { useForum } from '../../state/ForumProvider';
import type { GenerationId, Thread } from '../../types/forum';
import { typeBadgeClass, typeLabel } from '../../lib/format';

export function ChassisBadge({ id, size }: { id: GenerationId; size?: 'lg' }) {
  const { generations } = useForum();
  const g = generations.find((x) => x.id === id);
  if (!g) return null;
  return (
    <span className={'chassis-badge' + (size === 'lg' ? ' lg' : '')} title={g.models.join(' / ') + ' · ' + g.years}>
      <span className="dot" style={{ background: g.color }} />
      {g.chassis}
    </span>
  );
}

export function TypeBadge({ thread }: { thread: Thread }) {
  return (
    <span className={typeBadgeClass(thread.type, thread.isSolved)}>
      {thread.isSolved ? <CheckCircle2 size={12} aria-hidden="true" /> : null}
      {typeLabel(thread.type, thread.isSolved)}
    </span>
  );
}

export function PinnedBadge() {
  return (
    <span className="badge badge-pin">
      <Pin size={11} aria-hidden="true" />
      Pinned
    </span>
  );
}

export function YouBadge() {
  return <span className="badge badge-you">You</span>;
}
