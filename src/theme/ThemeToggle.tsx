import { Moon, Sun } from 'lucide-react';
import { useForum } from '../state/ForumProvider';

/** Switches dark and light mode. Dark is the default. */
export function ThemeToggle() {
  const { theme, toggleTheme } = useForum();
  const next = theme === 'dark' ? 'light' : 'dark';
  return (
    <button
      type="button"
      className="icon-btn"
      onClick={toggleTheme}
      aria-label={'Switch to ' + next + ' mode'}
      title={'Switch to ' + next + ' mode'}
      data-testid="theme-toggle"
    >
      {theme === 'dark' ? <Sun size={19} aria-hidden="true" /> : <Moon size={19} aria-hidden="true" />}
    </button>
  );
}
