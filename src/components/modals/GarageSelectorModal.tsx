import { Link } from 'react-router-dom';
import { Check } from 'lucide-react';
import { useForum } from '../../state/ForumProvider';
import type { Generation } from '../../types/forum';
import { Modal } from '../ui/Modal';
import { useUi } from '../layout/UiContext';

export function GarageOptions({ compact }: { compact?: boolean }) {
  const { generations, garage, toggleGarage } = useForum();
  return (
    <div className="garage-grid" data-testid="garage-options" style={compact ? undefined : undefined}>
      {generations.map((g: Generation) => {
        const on = garage.includes(g.id);
        return (
          <button
            key={g.id}
            type="button"
            className="garage-option"
            aria-pressed={on}
            onClick={() => toggleGarage(g.id)}
            data-testid={'garage-option-' + g.id}
          >
            <span className="go-top">
              <span className="go-chassis">
                <span className="dot" style={{ background: g.color, width: 9, height: 9 }} />
                {g.chassis}
              </span>
              <span className="check" aria-hidden="true">
                <Check size={14} strokeWidth={3} />
              </span>
            </span>
            <span className="go-models">{g.models.join(' / ')}</span>
            <span className="go-years">
              {g.years} · {g.engines.join(' / ')}
            </span>
            <span className="go-stripe" style={{ background: g.color, opacity: on ? 1 : 0.35 }} aria-hidden="true" />
          </button>
        );
      })}
    </div>
  );
}

export function GarageSelectorModal() {
  const { garageOpen, closeGarage } = useUi();
  const { garage } = useForum();
  return (
    <Modal
      open={garageOpen}
      onClose={closeGarage}
      title="My Garage"
      subtitle="Choose the Z cars you own. You can pick more than one."
      wide
      footer={
        <>
          <Link to="/garage" className="btn btn-ghost" onClick={closeGarage}>
            Open Garage page
          </Link>
          <button type="button" className="btn btn-primary" onClick={closeGarage} data-testid="garage-done">
            Done{garage.length ? ' · ' + garage.length : ''}
          </button>
        </>
      }
    >
      <GarageOptions />
    </Modal>
  );
}
