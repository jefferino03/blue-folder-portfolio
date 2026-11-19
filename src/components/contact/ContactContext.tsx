import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react";

type ContactContextValue = {
  open: boolean;
  openContact: (trigger: HTMLElement) => void;
  closeContact: () => void;
  returnFocus: () => void;
};

const ContactContext = createContext<ContactContextValue | null>(null);

export function ContactProvider({ children }: { children: ReactNode }) {
  const [open, setOpen] = useState(false);
  const trigger = useRef<HTMLElement | null>(null);

  const openContact = useCallback((element: HTMLElement) => {
    trigger.current = element;
    setOpen(true);
  }, []);
  const closeContact = useCallback(() => setOpen(false), []);
  const returnFocus = useCallback(() => trigger.current?.focus(), []);

  const value = useMemo(
    () => ({ open, openContact, closeContact, returnFocus }),
    [open, openContact, closeContact, returnFocus],
  );

  return <ContactContext.Provider value={value}>{children}</ContactContext.Provider>;
}

export function useContact() {
  const context = useContext(ContactContext);
  if (!context) throw new Error("useContact must be used within ContactProvider");
  return context;
}
