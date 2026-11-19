import { Mail } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useContact } from "./ContactContext";

export function ContactButton() {
  const { open, openContact } = useContact();

  return (
    <Button
      type="button"
      variant="outline"
      aria-label="Open contact information"
      aria-haspopup="dialog"
      aria-expanded={open}
      title="Let's Connect"
      onClick={(event) => openContact(event.currentTarget)}
      className="global-contact-button h-11 w-11 shrink-0 rounded-full bg-paper p-0 text-foreground hover:bg-paper sm:h-9 sm:w-auto sm:px-4"
    >
      <Mail size={16} strokeWidth={1.5} aria-hidden="true" />
      <span className="global-contact-text text-xs font-semibold">Let's Connect</span>
    </Button>
  );
}
