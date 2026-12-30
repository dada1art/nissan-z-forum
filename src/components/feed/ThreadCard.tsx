import { Link } from 'react-router-dom';
import { Bookmark, Eye, MapPin, MessageSquare, ThumbsUp } from 'lucide-react';
import { useForum } from '../../state/ForumProvider';
import type { Thread } from '../../types/forum';
import { compactNumber, formatPrice, threadHue, timeAgo } from '../../lib/format';
import { Avatar } from '../ui/Avatar';
import { ChassisBadge, PinnedBadge, TypeBadge, YouBadge } from '../ui/Badges';
import { PhotoPlaceholder } from '../ui/PhotoPlaceholder';

const HUES: Record<string, number> = { s30: 42, s130: 28, z31: 210, z32: 217, z33: 24, z34: 270, rz34: 0 };

export function ThreadCard({ thread, showChassis = true }: { thread: Thread; showChassis?: boolean }) {
  const { getUser, generations, isSaved, toggleSaved, isHelpful, toggleHelpfulThread } = useForum();
  const author = getUser(thread.authorId);
  const gen = generations.find((g) => g.id === thread.generationId);
  const saved = isSaved(thread.id);
  const helpful = isHelpful('thread', thread.id);
  const photos = thread.photos ?? [];
  const hasMedia = photos.length > 0 || thread.categoryId === 'builds' || thread.categoryId === 'marketplace';
  const market = thread.marketplace;

  return (
    <article className={'thread-card' + (hasMedia ? '' : ' no-media')} data-testid="thread-card" data-thread-id={thread.id}>
      <div className="thread-card-body">
        <div className="card-badges">
          {showChassis ? <ChassisBadge id={thread.generationId} /> : null}
          <TypeBadge thread={thread} />
          {thread.isPinned ? <PinnedBadge /> : null}
          {thread.isUserCreated ? <YouBadge /> : null}
          {market ? (
            <span className={'badge ' + (market.status === 'sold' ? '' : market.status === 'pending' ? 'badge-question' : 'badge-solved')}>
              {market.status === 'available' ? 'Available' : market.status === 'pending' ? 'Pending' : 'Sold'}
            </span>
          ) : null}
        </div>
        <h2>
          <Link to={'/t/' + thread.id}>{thread.title}</Link>
        </h2>
        <p className="card-excerpt">{thread.body}</p>
        {market ? (
          <div className="card-meta">
            <span className="card-price">{formatPrice(market.price, market.currency)}</span>
            <span className="stat">
              <MapPin size={13} aria-hidden="true" />
              {market.location}
            </span>
            <span>{market.condition}</span>
          </div>
        ) : null}
        {thread.build ? (
          <div className="card-meta">
            <span style={{ color: 'var(--text)', fontWeight: 600 }}>{thread.build.vehicleLabel}</span>
            {thread.build.power ? <span className="mono">{thread.build.power}</span> : null}
            <span>{thread.build.timeline.length} mods logged</span>
          </div>
        ) : null}
        {thread.diy ? (
          <div className="card-meta">
            <span>{thread.diy.difficulty}</span>
            <span>{thread.diy.timeEstimate}</span>
            <span>{thread.diy.steps.length ? thread.diy.steps.length + ' steps' : 'Guide'}</span>
          </div>
        ) : null}
        <div className="card-meta">
          <span className="author">
            <Avatar user={author} size={22} />
            {author.isCurrentUser ? 'You' : author.username}
          </span>
          <span>{timeAgo(thread.createdAt)}</span>
          <span className="stat" title="Replies">
            <MessageSquare size={13} aria-hidden="true" />
            {thread.replyCount}
          </span>
          <span className="stat" title="Views">
            <Eye size={13} aria-hidden="true" />
            {compactNumber(thread.viewCount)}
          </span>
        </div>
        <div className="card-actions">
          <button
            type="button"
            className={'react-btn' + (helpful ? ' is-helpful' : '')}
            aria-pressed={helpful}
            onClick={() => toggleHelpfulThread(thread.id)}
            aria-label={(helpful ? 'Remove helpful from ' : 'Mark helpful: ') + thread.title}
            data-testid="card-helpful"
          >
            <ThumbsUp size={15} aria-hidden="true" />
            <span className="count">{thread.helpfulCount}</span>
            <span>Helpful</span>
          </button>
          <button
            type="button"
            className={'react-btn' + (saved ? ' is-saved' : '')}
            aria-pressed={saved}
            onClick={() => toggleSaved(thread.id)}
            aria-label={(saved ? 'Remove from saved: ' : 'Save: ') + thread.title}
            data-testid="card-save"
          >
            <Bookmark size={15} aria-hidden="true" />
            {saved ? 'Saved' : 'Save'}
          </button>
        </div>
      </div>
      {hasMedia ? (
        <div className="thread-card-media">
          <PhotoPlaceholder
            hue={threadHue(thread, HUES[thread.generationId] ?? 0)}
            chassis={gen?.chassis ?? thread.generationId.toUpperCase()}
            generationId={thread.generationId}
            category={thread.categoryId}
            photo={photos[0]}
            photoCount={photos.length}
          />
        </div>
      ) : null}
    </article>
  );
}
