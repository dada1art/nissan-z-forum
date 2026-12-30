import { X } from 'lucide-react';
import { useForum } from '../../state/ForumProvider';

/** Shows the current toast message from the store. */
export function ToastHost() {
  const { toastMessage, dismissToast } = useForum();
  return (
    <div className="toast-host" aria-live="polite" role="status">
      {toastMessage ? (
        <div className="toast" data-testid="toast">
          <span>{toastMessage}</span>
          <button type="button" onClick={dismissToast} aria-label="Dismiss message">
            <X size={15} aria-hidden="true" />
          </button>
        </div>
      ) : null}
    </div>
  );
}

export const COMING_SOON = 'Coming in the full site';
