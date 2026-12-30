import { useForum } from '../../state/ForumProvider';
import { PhotoPlaceholder } from '../ui/PhotoPlaceholder';

const HUES: Record<string, number> = { s30: 42, s130: 28, z31: 210, z32: 217, z33: 24, z34: 270, rz34: 0 };

export function GenerationSpecBanner() {
  const { generations, categories, query, countThreads, allThreads } = useForum();
  const gen = query.generation === 'all' ? null : generations.find((g) => g.id === query.generation) ?? null;
  const cat = query.category === 'all' ? null : categories.find((c) => c.id === query.category) ?? null;
  const threadCount = countThreads(query.generation, query.category);
  const scoped = allThreads.filter((t) => query.generation === 'all' || t.generationId === query.generation);
  const replies = scoped.reduce((sum, t) => sum + t.replyCount, 0);
  const solved = scoped.filter((t) => t.isSolved).length;

  const hue = gen ? HUES[gen.id] ?? 0 : 350;

  return (
    <section className="banner" aria-labelledby="banner-title" data-testid="spec-banner">
      <div className="banner-art" aria-hidden="true">
        <div
          style={{
            position: 'absolute',
            inset: 0,
            background: `radial-gradient(70% 120% at 100% 0%, hsl(${hue} 60% 45% / 0.22), transparent 60%),
              linear-gradient(90deg, transparent 55%, hsl(${hue} 40% 40% / 0.08))`,
          }}
        />
        <div
          style={{
            position: 'absolute',
            left: 0,
            top: 0,
            bottom: 0,
            width: 4,
            background: gen ? gen.color : 'var(--accent)',
          }}
        />
      </div>
      <div className="banner-body">
        <div className="banner-main">
          <span className="eyebrow">
            {gen ? (
              <>
                <span className="dot" style={{ background: gen.color, width: 8, height: 8 }} />
                {gen.chassis} · {gen.years}
              </>
            ) : (
              <>Every Z · 1969–present</>
            )}
            {cat ? <> · {cat.shortLabel}</> : null}
          </span>
          <h1 id="banner-title">
            {gen ? (
              <>
                <span className="chassis-lg">{gen.chassis}</span>
                <span>{gen.models.map((m) => m.replace(/^Nissan Z /, 'Z ')).join(' / ')}</span>
              </>
            ) : (
              <span>All Generations</span>
            )}
          </h1>
          <p className="banner-summary">
            {cat ? cat.description : gen ? gen.summary : 'One modern community for every Nissan Z, from the Datsun 240Z to the RZ34.'}
          </p>
          <div className="banner-meta">
            <span>
              <strong>{threadCount}</strong> threads
            </span>
            <span>
              <strong>{replies}</strong> replies
            </span>
            <span>
              <strong>{solved}</strong> solved
            </span>
            {gen ? (
              <span>
                Engine <strong className="mono">{gen.engines.join(' / ')}</strong>
              </span>
            ) : null}
          </div>
          <div className="banner-tags">
            {gen
              ? gen.knownFor.map((k) => (
                  <span key={k} className="tag">
                    {k}
                  </span>
                ))
              : generations.map((g) => (
                  <span key={g.id} className="tag tag-mono">
                    <span className="dot" style={{ background: g.color, marginRight: 6 }} />
                    {g.chassis}
                  </span>
                ))}
          </div>
        </div>
        <div className="banner-visual" aria-hidden="true">
          <PhotoPlaceholder
            hue={hue}
            chassis={gen ? gen.chassis : 'Z'}
            generationId={gen?.id}
            variant="banner"
          />
        </div>
      </div>
    </section>
  );
}
