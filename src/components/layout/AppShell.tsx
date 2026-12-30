import { useEffect, type ReactNode } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import { isFeedPath, rememberFeed } from '../../lib/format';
import { GarageSelectorModal } from '../modals/GarageSelectorModal';
import { NewThreadModal } from '../modals/NewThreadModal';
import { SearchSheet } from '../modals/SearchSheet';
import { ToastHost } from '../ui/Toast';
import { GenerationChips, LeftSidebar } from './LeftSidebar';
import { MobileTabBar } from './MobileTabBar';
import { RightPanel } from './RightPanel';
import { TopNav } from './TopNav';
import { UiProvider } from './UiContext';

function ShellFrame({ children }: { children?: ReactNode }) {
  const location = useLocation();

  // Remember the last feed URL so Back from a thread can restore filters on a direct visit.
  useEffect(() => {
    if (isFeedPath(location.pathname)) rememberFeed(location.pathname + location.search);
  }, [location.pathname, location.search]);

  // Scroll to top on route change.
  useEffect(() => {
    window.scrollTo({ top: 0 });
  }, [location.pathname]);

  return (
    <div className="app">
      <a href="#main" className="skip-link">
        Skip to content
      </a>
      <TopNav />
      <div className="shell">
        <LeftSidebar />
        <main className="shell-main" id="main" tabIndex={-1}>
          <GenerationChips className="tablet-chips" />
          <GenerationChips className="mobile-chips" />
          {children ?? <Outlet />}
        </main>
        <RightPanel />
      </div>
      <MobileTabBar />
      <NewThreadModal />
      <GarageSelectorModal />
      <SearchSheet />
      <ToastHost />
    </div>
  );
}

export function AppShell({ children }: { children?: ReactNode }) {
  return (
    <UiProvider>
      <ShellFrame>{children}</ShellFrame>
    </UiProvider>
  );
}
