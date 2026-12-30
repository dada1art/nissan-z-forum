import { Bell, Plus, Search, Warehouse } from 'lucide-react';
import { useForum } from '../../state/ForumProvider';
import { ThemeToggle } from '../../theme/ThemeToggle';
import { BrandLogo } from '../ui/BrandLogo';
import { Avatar } from '../ui/Avatar';
import { COMING_SOON } from '../ui/Toast';
import { useUi } from './UiContext';
import { SearchBar } from './SearchBar';

export function GarageChip() {
  const { garage, generations } = useForum();
  const { openGarage } = useUi();
  const codes = garage
    .map((id) => generations.find((g) => g.id === id)?.chassis)
    .filter((c): c is string => Boolean(c));
  const shown = codes.slice(0, 3);
  return (
    <button
      type="button"
      className="garage-chip"
      onClick={openGarage}
      aria-label={'My Garage: ' + (codes.length ? codes.join(', ') : 'no cars') + '. Edit garage'}
      data-testid="garage-chip"
    >
      <Warehouse size={17} aria-hidden="true" />
      <span className="hide-mobile">Garage</span>
      <span className="codes">
        {shown.length ? (
          shown.map((c) => (
            <span key={c} className="code">
              {c}
            </span>
          ))
        ) : (
          <span className="code more">Add</span>
        )}
        {codes.length > 3 ? <span className="code more">+{codes.length - 3}</span> : null}
      </span>
    </button>
  );
}

export function TopNav() {
  const { toast, currentUser } = useForum();
  const { openNewThread, openSearch } = useUi();
  return (
    <header className="topnav">
      <div className="topnav-inner">
        <BrandLogo />
        <div className="topnav-search">
          <SearchBar />
        </div>
        <div className="topnav-actions">
          <button type="button" className="icon-btn mobile-only" onClick={openSearch} aria-label="Search" data-testid="mobile-search">
            <Search size={20} aria-hidden="true" />
          </button>
          <GarageChip />
          <button
            type="button"
            className="icon-btn hide-mobile"
            onClick={() => toast(COMING_SOON)}
            aria-label="Notifications"
            title="Notifications"
          >
            <Bell size={19} aria-hidden="true" />
          </button>
          <ThemeToggle />
          <button type="button" className="btn btn-primary new-thread-btn" onClick={openNewThread} data-testid="new-thread-btn">
            <Plus size={17} aria-hidden="true" />
            New Thread
          </button>
          <button
            type="button"
            className="icon-btn mobile-only"
            onClick={() => toast(COMING_SOON)}
            aria-label="Profile"
            style={{ width: 36, height: 36 }}
          >
            <Avatar user={currentUser} size={30} />
          </button>
        </div>
      </div>
    </header>
  );
}
