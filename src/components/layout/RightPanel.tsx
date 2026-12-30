import { Link } from 'react-router-dom';
import { Bookmark, Flame, Plus, RotateCcw, Warehouse } from 'lucide-react';
import { useForum } from '../../state/ForumProvider';
import { getTrendingThreads } from '../../state/selectors';
import { compactNumber } from '../../lib/format';
import { useUi } from './UiContext';

export function RightPanel() {
  const { generations, query, garage, savedThreads, allThreads, resetDemo, countThreads } = useForum();
  const { openGarage } = useUi();
  const gen = query.generation === 'all' ? null : generations.find((g) => g.id === query.generation) ?? null;
  const garageGens = generations.filter((g) => garage.includes(g.id));
  const trending = getTrendingThreads(allThreads, 5, query.generation);

  return (
    <aside className="shell-right" aria-label="Side panel">
      <section className="panel-card" aria-labelledby="rp-garage">
        <div className="panel-head">
          <h2 id="rp-garage">
            <Warehouse size={16} aria-hidden="true" />
            My Garage
          </h2>
          <button type="button" className="panel-link" onClick={openGarage}>
            Edit
          </button>
        </div>
        {garageGens.length ? (
          <div className="garage-cars">
            {garageGens.map((g) => (
              <Link key={g.id} to={'/g/' + g.id} className="garage-car">
                <span
                  className="code-box"
                  style={{ background: `linear-gradient(145deg, ${g.color}, color-mix(in srgb, ${g.color} 55%, #000))` }}
                >
                  {g.chassis}
                </span>
                <span className="info">
                  <span className="m" style={{ display: 'block' }}>
                    {g.models[0]}
                  </span>
                  <span className="y">
                    {g.years} · {countThreads(g.id, 'all')} threads
                  </span>
                </span>
              </Link>
            ))}
          </div>
        ) : (
          <p className="muted" style={{ fontSize: 13 }}>
            No cars yet.
          </p>
        )}
        <button type="button" className="btn btn-secondary btn-sm btn-block" style={{ marginTop: 12 }} onClick={openGarage}>
          <Plus size={15} aria-hidden="true" />
          {garageGens.length ? 'Manage cars' : 'Add a car'}
        </button>
      </section>

      <section className="panel-card" aria-labelledby="rp-specs">
        <div className="panel-head">
          <h2 id="rp-specs">Quick Specs</h2>
          {gen ? (
            <span className="chassis-badge">
              <span className="dot" style={{ background: gen.color }} />
              {gen.chassis}
            </span>
          ) : null}
        </div>
        {gen ? (
          <dl className="spec-rows">
            <div className="spec-row">
              <dt>Models</dt>
              <dd>{gen.models.map((m) => m.replace('Nissan ', '').replace('Datsun ', '')).join(', ')}</dd>
            </div>
            <div className="spec-row">
              <dt>Years</dt>
              <dd className="mono">{gen.years}</dd>
            </div>
            <div className="spec-row">
              <dt>Engine{gen.engines.length > 1 ? 's' : ''}</dt>
              <dd className="mono">{gen.engines.join(' / ')}</dd>
            </div>
            <div className="spec-row">
              <dt>Threads</dt>
              <dd>{countThreads(gen.id, 'all')}</dd>
            </div>
          </dl>
        ) : (
          <>
            <p className="muted" style={{ fontSize: 13, marginBottom: 10 }}>
              Seven generations of Z, from the 1969 Datsun 240Z to the Nissan Z.
            </p>
            <div className="timeline-strip" aria-hidden="true">
              {generations.map((g) => (
                <span key={g.id} style={{ background: g.color }} title={g.chassis} />
              ))}
            </div>
            <dl className="spec-rows" style={{ marginTop: 12 }}>
              <div className="spec-row">
                <dt>Generations</dt>
                <dd>{generations.length}</dd>
              </div>
              <div className="spec-row">
                <dt>Threads</dt>
                <dd>{countThreads('all', 'all')}</dd>
              </div>
              <div className="spec-row">
                <dt>Years</dt>
                <dd className="mono">1969–present</dd>
              </div>
            </dl>
          </>
        )}
      </section>

      <section className="panel-card" aria-labelledby="rp-trending">
        <div className="panel-head">
          <h2 id="rp-trending">
            <Flame size={16} aria-hidden="true" />
            Trending{gen ? ' in ' + gen.chassis : ''}
          </h2>
        </div>
        <ul className="mini-list">
          {trending.map((t, i) => {
            const g = generations.find((x) => x.id === t.generationId);
            return (
              <li key={t.id}>
                <div className="mini-item">
                  <span className="rank">{String(i + 1).padStart(2, '0')}</span>
                  <span className="t">
                    <Link to={'/t/' + t.id}>{t.title}</Link>
                    <span className="m">
                      <span className="mono">{g?.chassis}</span>
                      <span>{t.replyCount} replies</span>
                      <span>{compactNumber(t.helpfulCount)} helpful</span>
                    </span>
                  </span>
                </div>
              </li>
            );
          })}
        </ul>
      </section>

      <section className="panel-card" aria-labelledby="rp-saved">
        <div className="panel-head">
          <h2 id="rp-saved">
            <Bookmark size={16} aria-hidden="true" />
            Saved posts
          </h2>
          <Link to="/saved" className="panel-link">
            View all
          </Link>
        </div>
        {savedThreads.length ? (
          <ul className="mini-list">
            {savedThreads.slice(0, 4).map((t) => (
              <li key={t.id}>
                <div className="mini-item">
                  <span className="t">
                    <Link to={'/t/' + t.id}>{t.title}</Link>
                  </span>
                </div>
              </li>
            ))}
          </ul>
        ) : (
          <p className="muted" style={{ fontSize: 13 }}>
            Tap Save on any thread to keep it here.
          </p>
        )}
      </section>

      <section className="panel-card">
        <p className="muted" style={{ fontSize: 12.5, marginBottom: 10 }}>
          This is a preview with demo content. Reset removes your changes.
        </p>
        <button type="button" className="btn btn-outline btn-sm btn-block" onClick={resetDemo} data-testid="reset-demo">
          <RotateCcw size={15} aria-hidden="true" />
          Reset demo
        </button>
      </section>
    </aside>
  );
}
