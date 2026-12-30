import { NavLink, useLocation } from 'react-router-dom';
import { Bookmark, House, Plus, Search, Warehouse } from 'lucide-react';
import { isFeedPath } from '../../lib/format';
import { useUi } from './UiContext';

export function MobileTabBar() {
  const { openNewThread, openSearch } = useUi();
  const location = useLocation();
  const homeActive = isFeedPath(location.pathname) || location.pathname.startsWith('/t/');
  return (
    <nav className="tabbar" aria-label="Main">
      <NavLink to="/" className={'tab' + (homeActive ? ' is-active' : '')} data-testid="tab-home">
        <House size={21} aria-hidden="true" />
        Home
      </NavLink>
      <button type="button" className="tab" onClick={openSearch} data-testid="tab-search">
        <Search size={21} aria-hidden="true" />
        Search
      </button>
      <button type="button" className="tab tab-new" onClick={openNewThread} aria-label="New thread" data-testid="tab-new">
        <span className="fab">
          <Plus size={24} aria-hidden="true" />
        </span>
        New
      </button>
      <NavLink to="/saved" className={({ isActive }) => 'tab' + (isActive ? ' is-active' : '')} data-testid="tab-saved">
        <Bookmark size={21} aria-hidden="true" />
        Saved
      </NavLink>
      <NavLink to="/garage" className={({ isActive }) => 'tab' + (isActive ? ' is-active' : '')} data-testid="tab-garage">
        <Warehouse size={21} aria-hidden="true" />
        Garage
      </NavLink>
    </nav>
  );
}
