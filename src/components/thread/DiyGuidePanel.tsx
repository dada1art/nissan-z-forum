import { BookOpen, Clock, Gauge, Lightbulb, Wrench } from 'lucide-react';
import type { DiyDetails } from '../../types/forum';

const LEVEL: Record<DiyDetails['difficulty'], number> = { Easy: 1, Moderate: 2, Hard: 3 };

export function DiyGuidePanel({ diy }: { diy: DiyDetails }) {
  const level = LEVEL[diy.difficulty] ?? 2;
  return (
    <section className="panel" aria-labelledby="diy-title" data-testid="diy-panel">
      <h2 className="panel-title" id="diy-title">
        <span className="ico">
          <BookOpen size={17} aria-hidden="true" />
        </span>
        DIY Guide
      </h2>
      <div className="fact-grid">
        <div className="fact">
          <div className="k">Difficulty</div>
          <div className="v diff">
            {diy.difficulty}
            <span aria-hidden="true" style={{ display: 'inline-flex', gap: 3, marginLeft: 4 }}>
              {[1, 2, 3].map((n) => (
                <i key={n} className={n <= level ? 'on' : ''} />
              ))}
            </span>
          </div>
        </div>
        <div className="fact">
          <div className="k">Time</div>
          <div className="v" style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
            <Clock size={15} aria-hidden="true" className="muted" />
            {diy.timeEstimate}
          </div>
        </div>
        <div className="fact">
          <div className="k">Steps</div>
          <div className="v" style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
            <Gauge size={15} aria-hidden="true" className="muted" />
            {diy.steps.length || '—'}
          </div>
        </div>
      </div>

      {diy.tools.length ? (
        <div>
          <div className="sub-label">Tools</div>
          <ul className="tool-list">
            {diy.tools.map((t) => (
              <li key={t}>
                <Wrench size={13} aria-hidden="true" className="muted" />
                {t}
              </li>
            ))}
          </ul>
        </div>
      ) : null}

      {diy.parts && diy.parts.length ? (
        <div>
          <div className="sub-label">Parts</div>
          <ul className="tool-list">
            {diy.parts.map((t) => (
              <li key={t}>{t}</li>
            ))}
          </ul>
        </div>
      ) : null}

      {diy.steps.length ? (
        <div>
          <div className="sub-label">Steps</div>
          <ol className="steps">
            {diy.steps.map((s) => (
              <li key={s.n} className="step">
                <span className="step-n" aria-hidden="true">
                  {s.n}
                </span>
                <div>
                  <h3>{s.title}</h3>
                  <p>{s.body}</p>
                  {s.torqueSpecs && s.torqueSpecs.length ? (
                    <div className="torque">
                      <div className="torque-head">
                        <Wrench size={12} aria-hidden="true" />
                        Torque specs
                      </div>
                      {s.torqueSpecs.map((ts) => (
                        <div key={ts.fastener} className="torque-row">
                          <span>{ts.fastener}</span>
                          <span className="val">{ts.value}</span>
                        </div>
                      ))}
                    </div>
                  ) : null}
                  {s.tip ? (
                    <div className="tip">
                      <Lightbulb size={15} aria-hidden="true" />
                      <span>
                        <strong>Pro tip:</strong> {s.tip}
                      </span>
                    </div>
                  ) : null}
                </div>
              </li>
            ))}
          </ol>
        </div>
      ) : (
        <p className="muted" style={{ fontSize: 13.5 }}>
          The author described the job in the post above. Step cards are not added yet.
        </p>
      )}
    </section>
  );
}
