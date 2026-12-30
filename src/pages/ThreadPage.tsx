import { useParams } from 'react-router-dom';
import { ThreadDetailView } from '../components/thread/ThreadDetailView';

/** Thread detail for "/t/:threadId". */
export function ThreadPage() {
  const { threadId = '' } = useParams();
  return <ThreadDetailView threadId={threadId} />;
}
