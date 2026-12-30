import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Search } from 'lucide-react';
import { useForum } from '../../state/ForumProvider';
import { searchThreads } from '../../state/selectors';
import { feedPath, withQuery } from '../../lib/format';
import { Modal } from '../ui/Modal';
import { ChassisBadge } from '../ui/Badges';
import { useUi } from '../layout/UiContext';

/** Mobile search sheet with live results. */
export function SearchSheet() {
  const { searchOpen, closeSearch } = useUi();
  const { allThreads, generations, users, query } = useForum();
  const [text, setText] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    if (searchOpen) setText(query.search);
  }, [searchOpen, query.search]);

  const results = text.trim() ? searchThreads(allThreads, text, { generations, users }).slice(0, 8) : [];

  const showAll = () => {
    closeSearch();
    navigate(withQuery(feedPath('all', 'all'), text, query.sort));
  };

  return (
    <Modal open={searchOpen} onClose={closeSearch} title="Search" className="search-sheet" initialFocus="#sheet-search">
      <form
        className="search-field"
        role="search"
        onSubmit={(e) => {
          e.preventDefault();
          showAll();
        }}
      >
        <Search size={17} className="search-icon" aria-hidden="true" />
        <input
          id="sheet-search"
          type="search"
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Threads, chassis codes, tags, members…"
          aria-label="Search threads"
          data-testid="sheet-search-input"
        />
      </form>
      {text.trim() ? (
        results.length ? (
          <ul className="suggest-list">
            {results.map((t) => (
              <li key={t.id}>
                <Link to={'/t/' + t.id} onClick={closeSearch}>
                  <span style={{ display: 'flex', gap: 6 }}>
                    <ChassisBadge id={t.generationId} />
                  </span>
                  <span className="t">{t.title}</span>
                </Link>
              </li>
            ))}
          </ul>
        ) : (
          <p className="muted">No threads match “{text.trim()}”.</p>
        )
      ) : (
        <div>
          <div className="sub-label">Try a chassis code</div>
          <div className="chip-row">
            {generations.map((g) => (
              <button key={g.id} type="button" className="gen-chip" onClick={() => setText(g.chassis)}>
                <span className="dot" style={{ background: g.color }} />
                {g.chassis}
              </button>
            ))}
          </div>
        </div>
      )}
      {text.trim() ? (
        <button type="button" className="btn btn-secondary btn-block" onClick={showAll} data-testid="sheet-show-all">
          Show all results in the feed
        </button>
      ) : null}
    </Modal>
  );
}
