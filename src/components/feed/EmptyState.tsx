import type { ReactNode } from 'react';
import { SearchX } from 'lucide-react';

interface Props {
  title?: string;
  message?: string;
  icon?: ReactNode;
  action?: ReactNode;
}

export function EmptyState({
  title = 'No threads match',
  message = 'Try a different search, generation, or subcategory.',
  icon,
  action,
}: Props) {
  return (
    <div className="empty" data-testid="empty-state">
      <div className="empty-icon">{icon ?? <SearchX size={26} aria-hidden="true" />}</div>
      <h2>{title}</h2>
      <p>{message}</p>
      {action ? <div style={{ marginTop: 6 }}>{action}</div> : null}
    </div>
  );
}
