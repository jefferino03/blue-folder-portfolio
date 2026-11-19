import {
  createContext,
  useCallback,
  useContext,
  useLayoutEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";

const ARCHIVE_OPEN_KEY = "jeff.archive.open";

type ArchiveContextValue = {
  open: boolean;
  setOpen: (open: boolean) => void;
};

const ArchiveContext = createContext<ArchiveContextValue | null>(null);

export function ArchiveProvider({ children }: { children: ReactNode }) {
  const [open, setOpenState] = useState(false);

  // Restore before the browser paints so a refresh never flashes the closed folder.
  useLayoutEffect(() => {
    try {
      if (window.sessionStorage.getItem(ARCHIVE_OPEN_KEY) === "true") setOpenState(true);
    } catch {
      // Storage can be unavailable in privacy-restricted browsing contexts.
    }
  }, []);

  const setOpen = useCallback((nextOpen: boolean) => {
    try {
      window.sessionStorage.setItem(ARCHIVE_OPEN_KEY, String(nextOpen));
    } catch {
      // The persistent provider still preserves state during internal navigation.
    }
    setOpenState(nextOpen);
  }, []);

  const value = useMemo(() => ({ open, setOpen }), [open, setOpen]);
  return <ArchiveContext.Provider value={value}>{children}</ArchiveContext.Provider>;
}

export function useArchive() {
  const context = useContext(ArchiveContext);
  if (!context) throw new Error("useArchive must be used within ArchiveProvider");
  return context;
}
