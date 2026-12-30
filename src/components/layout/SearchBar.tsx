import { useEffect, useRef, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { Search, X } from 'lucide-react';
import { useForum } from '../../state/ForumProvider';
import { feedPath, isFeedPath, withQuery } from '../../lib/format';

/**
 * Live search. Updates the feed as the user types (about 150 ms debounce).
 * The search text lives in the ?q= query string so views can be shared.
 */
export function SearchBar() {
  const { query } = useForum();
  const location = useLocation();
  const navigate = useNavigate();
  const [text, setText] = useState(query.search);
  const inputRef = useRef<HTMLInputElement>(null);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const onFeed = isFeedPath(location.pathname);

  // Keep the box in sync when the URL or filters change from elsewhere (Clear filters, Back).
  const urlQ = onFeed ? (new URLSearchParams(location.search).get('q') ?? '') : query.search;
  useEffect(() => {
    setText((current) => (current.trim() === urlQ.trim() ? current : urlQ));
  }, [urlQ]);

  useEffect(() => () => {
    if (timer.current) clearTimeout(timer.current);
  }, []);

  // "/" focuses search.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const el = document.activeElement;
      const typing = el instanceof HTMLInputElement || el instanceof HTMLTextAreaElement || el instanceof HTMLSelectElement;
      if (e.key === '/' && !typing) {
        e.preventDefault();
        inputRef.current?.focus();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  const apply = (value: string) => {
    const sort = new URLSearchParams(location.search).get('sort');
    const sortKey = sort === 'newest' || sort === 'helpful' || sort === 'solved' ? sort : 'trending';
    if (onFeed) {
      navigate(withQuery(location.pathname, value, sortKey), { replace: true });
    } else {
      navigate(withQuery(feedPath(query.generation, query.category), value, query.sort));
    }
  };

  const onChange = (value: string) => {
    setText(value);
    if (timer.current) clearTimeout(timer.current);
    timer.current = setTimeout(() => apply(value), 150);
  };

  const clear = () => {
    if (timer.current) clearTimeout(timer.current);
    setText('');
    apply('');
    inputRef.current?.focus();
  };

  return (
    <div className="search-field" role="search">
      <Search size={17} className="search-icon" aria-hidden="true" />
      <input
        ref={inputRef}
        type="search"
        value={text}
        onChange={(e) => onChange(e.target.value)}
        onKeyDown={(e) => {
          if (e.key === 'Enter') {
            if (timer.current) clearTimeout(timer.current);
            apply(text);
          }
          if (e.key === 'Escape' && text) clear();
        }}
        placeholder="Search threads, chassis codes, tags, members…"
        aria-label="Search threads"
        data-testid="search-input"
      />
      {text ? (
        <button type="button" className="icon-btn search-clear" onClick={clear} aria-label="Clear search">
          <X size={16} aria-hidden="true" />
        </button>
      ) : (
        <span className="search-kbd" aria-hidden="true">
          /
        </span>
      )}
    </div>
  );
}
