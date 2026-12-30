import { Link, useNavigate } from 'react-router-dom';
import { ArrowLeft, CircleHelp, Eye, MessageSquare } from 'lucide-react';
import { useForum } from '../../state/ForumProvider';
import type { Thread } from '../../types/forum';
import { compactNumber, feedPath, plural, recallFeed, threadHue, timeAgo } from '../../lib/format';
import { Avatar } from '../ui/Avatar';
import { ChassisBadge, PinnedBadge, TypeBadge, YouBadge } from '../ui/Badges';
import { PhotoPlaceholder } from '../ui/PhotoPlaceholder';
import { EmptyState } from '../feed/EmptyState';
import { BuildJournalPanel } from './BuildJournalPanel';
import { DiyGuidePanel } from './DiyGuidePanel';
import { MarketplacePanel } from './MarketplacePanel';
import { PostItem } from './PostItem';
import { ReactionBar } from './ReactionBar';
import { ReplyComposer } from './ReplyComposer';
import { SolvedAnswerCard } from './SolvedAnswerCard';

const HUES: Record<string, number> = { s30: 42, s130: 28, z31: 210, z32: 217, z33: 24, z34: 270, rz34: 0 };

function BackRow({ thread }: { thread?: Thread }) {
  const navigate = useNavigate();
  const { generations, categories } = useForum();
  const gen = thread ? generations.find((g) => g.id === thread.generationId) : undefined;
  const cat = thread ? categories.find((c) => c.id === thread.categoryId) : undefined;

  const goBack = () => {
    const idx = (window.history.state as { idx?: number } | null)?.idx;
    if (typeof idx === 'number' && idx > 0) navigate(-1);
    else navigate(recallFeed());
  };

  return (
    <div className="back-row">
      <button type="button" className="back-btn" onClick={goBack} data-testid="back-button">
        <ArrowLeft size={17} aria-hidden="true" />
        Back
      </button>
      {thread && gen && cat ? (
        <nav className="crumbs" aria-label="Breadcrumb">
          <Link to={feedPath(gen.id, 'all')} className="mono">
            {gen.chassis}
          </Link>
          <span aria-hidden="true">/</span>
          <Link to={feedPath(gen.id, cat.id)}>{cat.shortLabel}</Link>
        </nav>
      ) : null}
    </div>
  );
}

export function ThreadDetailView({ threadId }: { threadId: string }) {
  const { getThread, getPosts, getUser, generations, categories } = useForum();
  const thread = getThread(threadId);

  if (!thread) {
    return (
      <div className="detail">
        <BackRow />
        <EmptyState
          title="Thread not found"
          message="This thread may have been removed, or the demo was reset."
          action={
            <Link to="/" className="btn btn-secondary">
              Go to the home feed
            </Link>
          }
        />
      </div>
    );
  }

  const posts = getPosts(thread.id);
  const author = getUser(thread.authorId);
  const gen = generations.find((g) => g.id === thread.generationId);
  const cat = categories.find((c) => c.id === thread.categoryId);
  const photos = thread.photos ?? [];
  const solution = thread.isSolved ? posts.find((p) => p.isSolution) : undefined;
  const showHero = photos.length > 0 || thread.categoryId === 'builds';
  const fitmentTags = thread.categoryId === 'chassis';

  return (
    <div className="detail" data-testid="thread-detail">
      <BackRow thread={thread} />

      <article className="detail-card">
        {showHero ? (
          <div className={'detail-hero' + (thread.categoryId === 'builds' ? ' tall' : '')}>
            <PhotoPlaceholder
              hue={threadHue(thread, HUES[thread.generationId] ?? 0)}
              chassis={gen?.chassis ?? ''}
              generationId={thread.generationId}
              photo={photos[0]}
              variant="hero"
            />
            {photos.length > 1 ? (
              <span className="art-count hero-count">{photos.length} photos</span>
            ) : null}
            <div className="hero-badges">
              {gen ? (
                <span className="chassis-badge lg">
                  <span className="dot" style={{ background: gen.color }} />
                  {gen.chassis} · {gen.models[0]}
                </span>
              ) : null}
            </div>
          </div>
        ) : null}
        <div className="detail-content">
          <div className="detail-badges">
            {!showHero ? <ChassisBadge id={thread.generationId} /> : null}
            <TypeBadge thread={thread} />
            {cat ? <span className="badge">{cat.label}</span> : null}
            {thread.isPinned ? <PinnedBadge /> : null}
            {thread.isUserCreated ? <YouBadge /> : null}
          </div>
          <h1>{thread.title}</h1>
          <div className="author-row">
            <Avatar user={author} size={32} />
            <span className="name">{author.isCurrentUser ? 'You' : author.username}</span>
            <span>· {timeAgo(thread.createdAt)}</span>
            <span className="detail-stats" style={{ marginLeft: 'auto' }}>
              <span>
                <Eye size={13} aria-hidden="true" />
                {compactNumber(thread.viewCount)}
              </span>
              <span>
                <MessageSquare size={13} aria-hidden="true" />
                {thread.replyCount}
              </span>
            </span>
          </div>
          <p className="post-body">{thread.body}</p>
          {thread.tags.length ? (
            <div className="tag-row" aria-label="Tags">
              {thread.tags.map((t) => (
                <span key={t} className={'tag' + (fitmentTags && /\d/.test(t) ? ' tag-mono' : '')}>
                  {t}
                </span>
              ))}
            </div>
          ) : null}
        </div>
        <div className="detail-footer">
          <ReactionBar thread={thread} />
        </div>
      </article>

      {thread.categoryId === 'diy' && thread.diy ? <DiyGuidePanel diy={thread.diy} /> : null}
      {thread.categoryId === 'builds' && thread.build ? <BuildJournalPanel build={thread.build} /> : null}
      {thread.categoryId === 'marketplace' && thread.marketplace ? <MarketplacePanel market={thread.marketplace} /> : null}
      {thread.categoryId === 'maintenance' && solution ? <SolvedAnswerCard post={solution} /> : null}
      {thread.categoryId === 'maintenance' && !thread.isSolved ? (
        <div className="unsolved-note">
          <CircleHelp size={17} aria-hidden="true" />
          Not solved yet. If a reply fixes it, the thread author can mark it as the solution.
        </div>
      ) : null}

      <section className="replies" aria-labelledby="replies-title">
        <h2 className="section-title" id="replies-title" style={{ padding: '4px 2px' }}>
          {plural(posts.length, 'reply', 'replies')}
        </h2>
        {posts.map((p) => (
          <PostItem key={p.id} post={p} thread={thread} />
        ))}
        <ReplyComposer threadId={thread.id} />
      </section>
    </div>
  );
}
