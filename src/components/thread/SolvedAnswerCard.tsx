import { ArrowDown, Check } from 'lucide-react';
import { useForum } from '../../state/ForumProvider';
import type { Post } from '../../types/forum';
import { Avatar } from '../ui/Avatar';

export function SolvedAnswerCard({ post }: { post: Post }) {
  const { getUser } = useForum();
  const author = getUser(post.authorId);
  return (
    <section className="solved-card" aria-labelledby="solved-title" data-testid="solved-card">
      <div className="solved-head" id="solved-title">
        <span className="ico">
          <Check size={17} strokeWidth={3} aria-hidden="true" />
        </span>
        Solved
      </div>
      <p className="post-body">{post.body}</p>
      <div className="author-row">
        <Avatar user={author} size={22} />
        <span>
          Answer by <span className="name">{author.isCurrentUser ? 'You' : author.username}</span>
        </span>
      </div>
      <a
        className="jump"
        href={'#post-' + post.id}
        onClick={(e) => {
          e.preventDefault();
          document.getElementById('post-' + post.id)?.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }}
      >
        Jump to the solution reply
        <ArrowDown size={14} aria-hidden="true" />
      </a>
    </section>
  );
}
