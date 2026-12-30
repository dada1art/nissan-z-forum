import { Link } from 'react-router-dom';
import { EmptyState } from '../components/feed/EmptyState';

export function NotFoundPage() {
  return (
    <EmptyState
      title="Page not found"
      message="That page does not exist."
      action={
        <Link to="/" className="btn btn-secondary">
          Go to the home feed
        </Link>
      }
    />
  );
}
