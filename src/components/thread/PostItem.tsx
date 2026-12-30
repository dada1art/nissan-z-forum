import { Check, ThumbsUp } from 'lucide-react';
import { useForum } from '../../state/ForumProvider';
import type { Post, Thread } from '../../types/forum';
import { timeAgo } from '../../lib/format';
import { Avatar } from '../ui/Avatar';

export function PostItem({ post, thread }: { post: Post; thread: Thread }) {
  const { getUser, isHelpful, toggleHelpfulPost, currentUser, markSolution, unmarkSolution, toast } = useForum();
  const author = getUser(post.authorId);
  const helpful = isHelpful('post', post.id);
  const canMark = thread.categoryId === 'maintenance' && thread.authorId === currentUser.id;

  return (
    <article
      id={'post-' + post.id}
      className={'post' + (post.isSolution ? ' is-solution' : '')}
      data-testid="post-item"
      data-solution={post.isSolution ? 'true' : undefined}
    >
      <Avatar user={author} size={40} />
      <div className="post-main">
        <div className="post-head">
          <span className="name">{author.isCurrentUser ? 'You' : author.username}</span>
          {author.isCurrentUser ? <span className="badge badge-you">You</span> : <span>Joined {author.joinedYear}</span>}
          <span>· {author.isCurrentUser && Date.now() - Date.parse(post.createdAt) < 60000 ? 'Just now' : timeAgo(post.createdAt)}</span>
          {post.isSolution ? (
            <span className="badge badge-solved solution-label" data-testid="solution-label">
              <Check size={12} strokeWidth={3} aria-hidden="true" />
              Solution
            </span>
          ) : null}
        </div>
        <p className="post-body">{post.body}</p>
        <div className="post-actions">
          <button
            type="button"
            className={'react-btn' + (helpful ? ' is-helpful' : '')}
            aria-pressed={helpful}
            onClick={() => toggleHelpfulPost(post.id)}
            data-testid="post-helpful"
          >
            <ThumbsUp size={14} aria-hidden="true" />
            Helpful
            <span className="count">{post.helpfulCount}</span>
          </button>
          {canMark ? (
            post.isSolution ? (
              <button
                type="button"
                className="react-btn"
                onClick={() => {
                  unmarkSolution(thread.id);
                  toast('Solution removed');
                }}
              >
                Unmark solution
              </button>
            ) : (
              <button
                type="button"
                className="react-btn"
                onClick={() => {
                  markSolution(thread.id, post.id);
                  toast('Marked as solution');
                }}
              >
                <Check size={14} aria-hidden="true" />
                Mark as solution
              </button>
            )
          ) : null}
        </div>
      </div>
    </article>
  );
}
