import { Link, useLocation } from 'react-router-dom';
import {
  BookOpen,
  CircleDot,
  Gauge,
  Layers,
  MessageSquare,
  Settings2,
  ShoppingBag,
  Wrench,
} from 'lucide-react';
import { useForum } from '../../state/ForumProvider';
import type { CategoryId } from '../../types/forum';
import { feedPath, isFeedPath, withQuery } from '../../lib/format';
import { useUi } from './UiContext';

const CATEGORY_ICONS: Record<CategoryId, typeof Wrench> = {
  diy: BookOpen,
  builds: Gauge,
  engine: Settings2,
  chassis: CircleDot,
  maintenance: Wrench,
  marketplace: ShoppingBag,
};

/** Keep ?q= and ?sort= when switching generation or subcategory inside the feed. */
export function useFeedQuerySuffix(): string {
  const location = useLocation();
  const { query } = useForum();
  if (!isFeedPath(location.pathname)) return '';
  const url = withQuery('/', query.search, query.sort);
  return url === '/' ? '' : url.slice(1);
}

export function LeftSidebar() {
  const { generations, categories, countThreads, query, garage } = useForum();
  const { openGarage } = useUi();
  const suffix = useFeedQuerySuffix();
  const location = useLocation();
  const onFeed = isFeedPath(location.pathname);
  const garageGens = generations.filter((g) => garage.includes(g.id));

  return (
    <aside className="shell-left" aria-label="Forum navigation">
      <nav className="side-card" aria-label="Generations">
        <div className="side-title">Generations</div>
        <ul className="side-list">
          <li>
            <Link
              to={'/' + suffix}
              className={'side-item' + (onFeed && query.generation === 'all' ? ' is-active' : '')}
              aria-current={onFeed && query.generation === 'all' ? 'page' : undefined}
              data-testid="gen-all"
            >
              <Layers size={16} className="cat-icon" aria-hidden="true" />
              <span className="gen-text">
                <span className="gen-all">All Generations</span>
                <span className="gen-models">1969–present</span>
              </span>
              <span className="count">{countThreads('all', 'all')}</span>
            </Link>
          </li>
          {generations.map((g) => {
            const active = onFeed && query.generation === g.id;
            return (
              <li key={g.id}>
                <Link
                  to={feedPath(g.id, query.category === 'all' || !onFeed ? 'all' : query.category) + suffix}
                  className={'side-item' + (active ? ' is-active' : '')}
                  aria-current={active ? 'page' : undefined}
                  data-testid={'gen-' + g.id}
                >
                  <span className="dot" style={{ background: g.color }} aria-hidden="true" />
                  <span className="gen-text">
                    <span className="gen-chassis">{g.chassis}</span>
                    <span className="gen-models">
                      {g.models[0].replace('Nissan ', '').replace('Datsun ', 'Datsun ')}
                      {g.models.length > 1 ? ' +' + (g.models.length - 1) : ''} · {g.years}
                    </span>
                  </span>
                  <span className="count">{countThreads(g.id, 'all')}</span>
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>

      <nav className="side-card" aria-label="Subcategories">
        <div className="side-title">Subcategories</div>
        <ul className="side-list">
          <li>
            <Link
              to={feedPath(query.generation, 'all') + suffix}
              className={'side-item' + (onFeed && query.category === 'all' ? ' is-active' : '')}
              data-testid="cat-all"
            >
              <MessageSquare size={16} className="cat-icon" aria-hidden="true" />
              <span className="cat-label">All Posts</span>
              <span className="count">{countThreads(query.generation, 'all')}</span>
            </Link>
          </li>
          {categories.map((c) => {
            const Icon = CATEGORY_ICONS[c.id];
            const active = onFeed && query.category === c.id;
            return (
              <li key={c.id}>
                <Link
                  to={feedPath(query.generation, c.id) + suffix}
                  className={'side-item' + (active ? ' is-active' : '')}
                  aria-current={active ? 'page' : undefined}
                  title={c.label}
                  data-testid={'cat-' + c.id}
                >
                  <Icon size={16} className="cat-icon" aria-hidden="true" />
                  <span className="cat-label">{c.label}</span>
                  <span className="count">{countThreads(query.generation, c.id)}</span>
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>

      <div className="side-card">
        <div className="panel-head" style={{ marginBottom: 6 }}>
          <div className="side-title" style={{ padding: '6px 10px' }}>
            My Garage
          </div>
          <button type="button" className="panel-link" onClick={openGarage}>
            Edit
          </button>
        </div>
        <div className="garage-mini">
          {garageGens.length ? (
            garageGens.map((g) => (
              <span key={g.id} className="chassis-badge">
                <span className="dot" style={{ background: g.color }} />
                {g.chassis}
              </span>
            ))
          ) : (
            <span className="empty">No cars yet. Add the Z cars you own.</span>
          )}
        </div>
      </div>
    </aside>
  );
}

/** Horizontal generation switcher for tablet and mobile. */
export function GenerationChips({ className }: { className: string }) {
  const { generations, countThreads, query } = useForum();
  const suffix = useFeedQuerySuffix();
  const location = useLocation();
  const onFeed = isFeedPath(location.pathname);
  const cat = onFeed ? query.category : 'all';
  return (
    <nav className={className} aria-label="Generations">
      <div className="chip-row">
        <Link
          to={feedPath('all', cat) + suffix}
          className={'gen-chip' + (onFeed && query.generation === 'all' ? ' is-active' : '')}
          data-testid="chip-all"
        >
          All Z
          <span className="count">{countThreads('all', cat)}</span>
        </Link>
        {generations.map((g) => {
          const active = onFeed && query.generation === g.id;
          return (
            <Link
              key={g.id}
              to={feedPath(g.id, cat) + suffix}
              className={'gen-chip' + (active ? ' is-active' : '')}
              aria-current={active ? 'page' : undefined}
              data-testid={'chip-' + g.id}
            >
              <span className="dot" style={{ background: g.color }} aria-hidden="true" />
              {g.chassis}
              <span className="count">{countThreads(g.id, cat)}</span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
