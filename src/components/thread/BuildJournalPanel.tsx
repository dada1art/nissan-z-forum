import { Check, Gauge } from 'lucide-react';
import type { BuildDetails } from '../../types/forum';
import { formatDate } from '../../lib/format';

export function BuildJournalPanel({ build }: { build: BuildDetails }) {
  const timeline = [...build.timeline].sort((a, b) => Date.parse(a.date) - Date.parse(b.date));
  return (
    <section className="panel" aria-labelledby="build-title" data-testid="build-panel">
      <h2 className="panel-title" id="build-title">
        <span className="ico">
          <Gauge size={17} aria-hidden="true" />
        </span>
        Build Journal
      </h2>
      <div className="build-spec">
        <div>
          <div className="sub-label">Vehicle</div>
          <div className="build-vehicle">{build.vehicleLabel}</div>
          {build.power ? (
            <div className="power-chip">
              <Gauge size={13} aria-hidden="true" />
              {build.power}
            </div>
          ) : null}
        </div>
        <div>
          <div className="sub-label">Key mods</div>
          <ul className="mod-list">
            {build.keyMods.map((m) => (
              <li key={m}>
                <Check size={14} aria-hidden="true" />
                {m}
              </li>
            ))}
          </ul>
        </div>
      </div>
      {timeline.length ? (
        <div>
          <div className="sub-label">Mod timeline · {timeline.length} entries</div>
          <ol className="timeline" data-testid="build-timeline">
            {timeline.map((m) => (
              <li key={m.id}>
                <div className="date">{formatDate(m.date)}</div>
                <div className="tl-title">
                  {m.title}
                  {m.category ? <span className="tag">{m.category}</span> : null}
                </div>
                {m.detail ? <div className="tl-detail">{m.detail}</div> : null}
              </li>
            ))}
          </ol>
        </div>
      ) : null}
    </section>
  );
}
