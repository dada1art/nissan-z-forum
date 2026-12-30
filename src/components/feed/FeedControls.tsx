import { useLocation, useNavigate } from 'react-router-dom';
import { ChevronDown, Warehouse, X } from 'lucide-react';
import { useForum } from '../../state/ForumProvider';
import type { SortKey } from '../../types/forum';
import { SORT_LABELS, feedPath, plural, withQuery } from '../../lib/format';

export function FeedControls({ resultCount }: { resultCount: number }) {
  const { categories, generations, query, countThreads, garage, garageOnly, setGarageOnly, toast } = useForum();
  const navigate = useNavigate();
  const location = useLocation();

  const suffix = (() => {
    const url = withQuery('/', query.search, query.sort);
    return url === '/' ? '' : url.slice(1);
  })();

  const setSort = (sort: SortKey) => {
    navigate(withQuery(location.pathname, query.search, sort), { replace: true });
  };

  const gen = query.generation === 'all' ? null : generations.find((g) => g.id === query.generation);
  const cat = query.category === 'all' ? null : categories.find((c) => c.id === query.category);
  const garageCodes = garage.map((id) => generations.find((g) => g.id === id)?.chassis ?? id);
  const singleGarage = garage.length === 1;
  const garageActive = garageOnly || (singleGarage && query.generation === garage[0]);

  const toggleGarage = () => {
    if (garage.length === 0) {
      toast('Add a car to My Garage first');
      return;
    }
    if (garageActive) {
      if (garageOnly) setGarageOnly(false);
      if (singleGarage && query.generation === garage[0]) navigate('/' + suffix);
      return;
    }
    if (singleGarage) {
      navigate(feedPath(garage[0], query.category) + suffix);
    } else {
      if (query.generation !== 'all') navigate('/' + suffix);
      setGarageOnly(true);
    }
  };

  const goCategory = (c: 'all' | (typeof categories)[number]['id']) => feedPath(query.generation, c) + suffix;

  const hasFilters =
    query.generation !== 'all' || query.category !== 'all' || query.search.trim() !== '' || query.sort !== 'trending' || garageOnly;

  const clearAll = () => navigate('/');

  return (
    <div className="feed-controls">
      <div className="feed-controls-row">
        <div className="pill-row" role="group" aria-label="Subcategories">
          <a
            href={goCategory('all')}
            className={'pill' + (query.category === 'all' ? ' is-active' : '')}
            aria-pressed={query.category === 'all'}
            onClick={(e) => {
              e.preventDefault();
              navigate(goCategory('all'));
            }}
            data-testid="pill-all"
          >
            All Posts
            <span className="pill-count">{countThreads(query.generation, 'all')}</span>
          </a>
          {categories.map((c) => (
            <a
              key={c.id}
              href={goCategory(c.id)}
              className={'pill' + (query.category === c.id ? ' is-active' : '')}
              aria-pressed={query.category === c.id}
              onClick={(e) => {
                e.preventDefault();
                navigate(goCategory(c.id));
              }}
              title={c.label}
              data-testid={'pill-' + c.id}
            >
              <span className="pill-label-full">{c.label}</span>
              <span className="pill-label-short">{c.shortLabel}</span>
              <span className="pill-count">{countThreads(query.generation, c.id)}</span>
            </a>
          ))}
        </div>
        <label className="sort-wrap">
          <span className="sr-only">Sort threads</span>
          <select value={query.sort} onChange={(e) => setSort(e.target.value as SortKey)} data-testid="sort-select">
            {(Object.keys(SORT_LABELS) as SortKey[]).map((k) => (
              <option key={k} value={k}>
                {SORT_LABELS[k]}
              </option>
            ))}
          </select>
          <ChevronDown size={16} aria-hidden="true" />
        </label>
      </div>

      <div className="active-bar" data-testid="active-filters">
        <span className="result-count">
          <strong>{resultCount}</strong> {resultCount === 1 ? 'thread' : 'threads'}
        </span>
        {gen ? (
          <span className="filter-chip">
            <span className="dot" style={{ background: gen.color }} />
            <span className="mono">{gen.chassis}</span>
            <button type="button" onClick={() => navigate(feedPath('all', query.category) + suffix)} aria-label={'Remove generation filter ' + gen.chassis}>
              <X size={13} aria-hidden="true" />
            </button>
          </span>
        ) : null}
        {cat ? (
          <span className="filter-chip">
            {cat.label}
            <button type="button" onClick={() => navigate(feedPath(query.generation, 'all') + suffix)} aria-label={'Remove subcategory filter ' + cat.label}>
              <X size={13} aria-hidden="true" />
            </button>
          </span>
        ) : null}
        {query.search.trim() ? (
          <span className="filter-chip">
            “{query.search.trim()}”
            <button type="button" onClick={() => navigate(withQuery(location.pathname, '', query.sort), { replace: true })} aria-label="Remove search">
              <X size={13} aria-hidden="true" />
            </button>
          </span>
        ) : null}
        {query.sort !== 'trending' ? (
          <span className="filter-chip">
            Sort: {SORT_LABELS[query.sort]}
            <button type="button" onClick={() => setSort('trending')} aria-label="Reset sort">
              <X size={13} aria-hidden="true" />
            </button>
          </span>
        ) : null}
        {garageOnly ? (
          <span className="filter-chip">
            <Warehouse size={13} aria-hidden="true" />
            My cars: {garageCodes.join(', ')}
            <button type="button" onClick={() => setGarageOnly(false)} aria-label="Stop showing only my cars">
              <X size={13} aria-hidden="true" />
            </button>
          </span>
        ) : null}
        {hasFilters ? (
          <button type="button" className="clear-link" onClick={clearAll} data-testid="clear-filters">
            Clear filters
          </button>
        ) : null}
        <button
          type="button"
          className="garage-toggle"
          aria-pressed={garageActive}
          onClick={toggleGarage}
          data-testid="garage-toggle"
          title={garageCodes.length ? 'Show only ' + plural(garage.length, 'car') + ' in My Garage' : undefined}
        >
          <span className="switch" aria-hidden="true" />
          Show my cars
        </button>
      </div>
    </div>
  );
}
