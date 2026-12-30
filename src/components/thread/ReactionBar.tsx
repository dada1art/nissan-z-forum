import { Bookmark, Share2, ThumbsUp } from 'lucide-react';
import { useForum } from '../../state/ForumProvider';
import type { Thread } from '../../types/forum';

export function ReactionBar({ thread }: { thread: Thread }) {
  const { isHelpful, toggleHelpfulThread, isSaved, toggleSaved, toast } = useForum();
  const helpful = isHelpful('thread', thread.id);
  const saved = isSaved(thread.id);

  const share = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      toast('Link copied');
    } catch {
      toast('Coming in the full site');
    }
  };

  return (
    <div className="reaction-bar" role="group" aria-label="Thread reactions">
      <button
        type="button"
        className={'react-btn' + (helpful ? ' is-helpful' : '')}
        aria-pressed={helpful}
        onClick={() => toggleHelpfulThread(thread.id)}
        data-testid="detail-helpful"
      >
        <ThumbsUp size={16} aria-hidden="true" />
        Helpful
        <span className="count">{thread.helpfulCount}</span>
      </button>
      <button
        type="button"
        className={'react-btn' + (saved ? ' is-saved' : '')}
        aria-pressed={saved}
        onClick={() => toggleSaved(thread.id)}
        data-testid="detail-save"
      >
        <Bookmark size={16} aria-hidden="true" />
        {saved ? 'Saved' : 'Save'}
      </button>
      <button type="button" className="react-btn" onClick={share} data-testid="detail-share">
        <Share2 size={16} aria-hidden="true" />
        Share
      </button>
    </div>
  );
}
