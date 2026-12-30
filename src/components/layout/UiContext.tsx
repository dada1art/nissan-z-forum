import { createContext, useCallback, useContext, useMemo, useState, type ReactNode } from 'react';

interface UiState {
  newThreadOpen: boolean;
  garageOpen: boolean;
  searchOpen: boolean;
  openNewThread: () => void;
  closeNewThread: () => void;
  openGarage: () => void;
  closeGarage: () => void;
  openSearch: () => void;
  closeSearch: () => void;
}

const UiContext = createContext<UiState | null>(null);

/** Small UI-only state for modals and sheets. Data stays in ForumProvider. */
export function UiProvider({ children }: { children: ReactNode }) {
  const [newThreadOpen, setNewThreadOpen] = useState(false);
  const [garageOpen, setGarageOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);

  const openNewThread = useCallback(() => setNewThreadOpen(true), []);
  const closeNewThread = useCallback(() => setNewThreadOpen(false), []);
  const openGarage = useCallback(() => setGarageOpen(true), []);
  const closeGarage = useCallback(() => setGarageOpen(false), []);
  const openSearch = useCallback(() => setSearchOpen(true), []);
  const closeSearch = useCallback(() => setSearchOpen(false), []);

  const value = useMemo(
    () => ({
      newThreadOpen,
      garageOpen,
      searchOpen,
      openNewThread,
      closeNewThread,
      openGarage,
      closeGarage,
      openSearch,
      closeSearch,
    }),
    [newThreadOpen, garageOpen, searchOpen, openNewThread, closeNewThread, openGarage, closeGarage, openSearch, closeSearch],
  );

  return <UiContext.Provider value={value}>{children}</UiContext.Provider>;
}

export function useUi(): UiState {
  const ctx = useContext(UiContext);
  if (!ctx) throw new Error('useUi must be used inside <UiProvider>.');
  return ctx;
}
