import { useState } from 'react';
import { Send } from 'lucide-react';
import { useForum } from '../../state/ForumProvider';
import { Avatar } from '../ui/Avatar';

export function ReplyComposer({ threadId }: { threadId: string }) {
  const { addReply, currentUser, toast } = useForum();
  const [text, setText] = useState('');
  const [error, setError] = useState('');

  const submit = () => {
    if (!text.trim()) {
      setError('Write a reply before you post.');
      return;
    }
    addReply(threadId, text);
    setText('');
    setError('');
    toast('Reply posted');
  };

  return (
    <form
      className="composer"
      onSubmit={(e) => {
        e.preventDefault();
        submit();
      }}
      data-testid="reply-composer"
    >
      <Avatar user={currentUser} size={40} />
      <div className="composer-main">
        <label htmlFor="reply-text" className="sr-only">
          Your reply
        </label>
        <textarea
          id="reply-text"
          className="textarea"
          placeholder="Add your reply. Share what worked on your Z."
          value={text}
          onChange={(e) => {
            setText(e.target.value);
            if (error) setError('');
          }}
          onKeyDown={(e) => {
            if ((e.metaKey || e.ctrlKey) && e.key === 'Enter') submit();
          }}
          aria-invalid={error ? true : undefined}
          aria-describedby={error ? 'reply-error' : undefined}
          data-testid="reply-text"
        />
        <div className="composer-foot">
          {error ? (
            <span className="field-error" id="reply-error" role="alert">
              {error}
            </span>
          ) : (
            <span className="hint">Posting as You</span>
          )}
          <button type="submit" className="btn btn-primary btn-sm" data-testid="post-reply">
            <Send size={14} aria-hidden="true" />
            Post reply
          </button>
        </div>
      </div>
    </form>
  );
}
