import { RotateCcw } from 'lucide-react';
import { useForum } from '../state/ForumProvider';
import { getGarageThreads } from '../state/selectors';
import { plural } from '../lib/format';
import { GarageOptions } from '../components/modals/GarageSelectorModal';
import { EmptyState } from '../components/feed/EmptyState';
import { ThreadFeed } from '../components/feed/ThreadFeed';

/** My Garage for "/garage". */
export function GaragePage() {
  const { generations, garage, allThreads, resetDemo } = useForum();
  const garageGens = generations.filter((g) => garage.includes(g.id));
  const garageThreads = getGarageThreads(allThreads, garage).sort(
    (a, b) => b.helpfulCount + b.replyCount - (a.helpfulCount + a.replyCount),
  );
  return (
    <>
      <div className="page-head">
        <div>
          <h1>My Garage</h1>
          <p>
            {garageGens.length
              ? plural(garageGens.length, 'car') + ': ' + garageGens.map((g) => g.chassis).join(', ')
              : 'Choose the Z cars you own.'}
          </p>
        </div>
        <button type="button" className="btn btn-outline btn-sm" onClick={resetDemo} data-testid="reset-demo-garage">
          <RotateCcw size={15} aria-hidden="true" />
          Reset demo
        </button>
      </div>
      <GarageOptions />
      <h2 className="section-title" style={{ padding: '8px 2px 0' }}>
        Threads for your cars
        <span className="n">{garageThreads.length}</span>
      </h2>
      {garage.length === 0 ? (
        <EmptyState title="Your garage is empty" message="Pick one or more generations above to see their threads here." />
      ) : (
        <ThreadFeed threads={garageThreads} showChassis={garage.length > 1} />
      )}
    </>
  );
}
