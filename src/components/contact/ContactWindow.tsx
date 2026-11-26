import * as DialogPrimitive from "@radix-ui/react-dialog";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useState } from "react";
import { ArrowUpRight, Download, FileText, Linkedin, Mail, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { contactConfig, externalContactLinkProps } from "@/lib/contact";
import { useContact } from "./ContactContext";
import { ResumeViewer } from "./ResumeViewer";

const MotionOverlay = motion.create(DialogPrimitive.Overlay);
const MotionContent = motion.create(DialogPrimitive.Content);

function ContactLink({
  icon,
  label,
  value,
  href,
  external = false,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
  href: string;
  external?: boolean;
}) {
  const openExternally = (event: React.MouseEvent<HTMLAnchorElement>) => {
    if (!external) return;
    // Keyboard activation and modifier clicks keep the browser's native link behaviour.
    if (
      event.defaultPrevented ||
      event.detail === 0 ||
      event.button !== 0 ||
      event.metaKey ||
      event.ctrlKey ||
      event.shiftKey ||
      event.altKey
    ) {
      return;
    }
    event.preventDefault();
    const tab = window.open("about:blank", "_blank");
    if (tab) {
      tab.opener = null;
      tab.location.href = href;
      return;
    }
    // Embedded previews can block new tabs: ask the host window to navigate instead.
    window.open(href, "_top");
  };

  return (
    <a
      href={href}
      onClick={openExternally}
      {...(external ? externalContactLinkProps : {})}
      className="contact-option group flex min-h-[72px] cursor-pointer items-center gap-3 rounded-2xl border border-border bg-experience-neutral p-3.5 text-foreground outline-none focus-visible:ring-4 focus-visible:ring-ring sm:gap-4 sm:p-4"
    >
      <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-sky/50">
        {icon}
      </span>
      <span className="min-w-0 flex-1">
        <span className="block text-[10px] font-bold uppercase tracking-[0.14em] text-muted-foreground">{label}</span>
        <span className="mt-1 block break-words text-xs font-semibold sm:text-sm">{value}</span>
      </span>
      <ArrowUpRight className="shrink-0 text-muted-foreground transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" size={18} strokeWidth={1.4} aria-hidden="true" />
    </a>
  );
}

export function ContactWindow() {
  const { open, closeContact, returnFocus } = useContact();
  const reduce = useReducedMotion() ?? false;
  const [resumeOpen, setResumeOpen] = useState(false);

  return (
    <DialogPrimitive.Root open={open} onOpenChange={(nextOpen) => { if (!nextOpen) closeContact(); }}>
      <AnimatePresence onExitComplete={returnFocus}>
        {open && (
          <DialogPrimitive.Portal forceMount>
            <MotionOverlay
              forceMount
              className="contact-backdrop fixed inset-0 z-[90]"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: reduce ? 0 : 0.25 }}
            />
            <MotionContent
              forceMount
              className="contact-window fixed z-[100] flex flex-col overflow-hidden rounded-2xl border border-border bg-paper outline-none"
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: reduce ? 0 : 0.3, ease: [0.22, 1, 0.36, 1] }}
              onCloseAutoFocus={(event) => {
                event.preventDefault();
                returnFocus();
              }}
            >
              <div className="relative flex h-14 shrink-0 items-center justify-between border-b border-border px-4">
                <div className="flex items-center gap-2">
                  <DialogPrimitive.Close asChild>
                    <Button variant="ghost" size="icon" aria-label="Close contact window" title="Close contact window" className="h-8 w-8 rounded-full bg-experience-close text-foreground hover:bg-experience-close">
                      <X size={14} />
                    </Button>
                  </DialogPrimitive.Close>
                  <span className="h-3 w-3 rounded-full bg-mustard" aria-hidden="true" />
                  <span className="h-3 w-3 rounded-full bg-experience-sage" aria-hidden="true" />
                </div>
                <span className="absolute left-1/2 -translate-x-1/2 text-xs font-semibold">contact.app</span>
                <span className="hidden text-[9px] font-semibold uppercase tracking-[0.12em] text-muted-foreground sm:block">JEFF.ARCHIVE</span>
              </div>

              <div className="min-h-0 overflow-y-auto overscroll-contain px-6 py-7 sm:px-8 sm:py-8">
                <p className="text-[10px] font-bold uppercase tracking-[0.17em] text-muted-foreground">Contact directory</p>
                <DialogPrimitive.Title className="mt-3 font-serif text-5xl leading-tight sm:text-6xl">Let's connect.</DialogPrimitive.Title>
                <DialogPrimitive.Description className="mt-4 max-w-md text-sm leading-relaxed text-muted-foreground">
                  Have an opportunity, collaboration, or just want to say hello?
                </DialogPrimitive.Description>

                <div className="mt-8 space-y-3" aria-label="Contact options">
                  <ContactLink
                    icon={<Mail size={21} strokeWidth={1.4} aria-hidden="true" />}
                    label={contactConfig.email.label}
                    value={contactConfig.email.value}
                    href={contactConfig.email.href}
                  />
                  <ContactLink
                    icon={<Linkedin size={21} strokeWidth={1.4} aria-hidden="true" />}
                    label={contactConfig.linkedIn.label}
                    value={contactConfig.linkedIn.value}
                    href={contactConfig.linkedIn.href}
                    external
                  />
                  <div className="contact-option flex min-h-[72px] items-start gap-3 rounded-2xl border border-border bg-experience-neutral p-3.5 sm:gap-4 sm:p-4">
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-sky/50">
                      <FileText size={21} strokeWidth={1.4} aria-hidden="true" />
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block text-[10px] font-bold uppercase tracking-[0.14em] text-muted-foreground">{contactConfig.resume.label}</span>
                      <span className="mt-1 block text-xs font-semibold sm:text-sm">{contactConfig.resume.description}</span>
                      <div className="mt-3 flex flex-wrap gap-2">
                        <DialogPrimitive.Root open={resumeOpen} onOpenChange={setResumeOpen}>
                          <DialogPrimitive.Trigger asChild>
                            <Button variant="outline" className="min-h-11 px-3 text-xs"><FileText />View Résumé</Button>
                          </DialogPrimitive.Trigger>
                          {resumeOpen && <ResumeViewer />}
                        </DialogPrimitive.Root>
                        <Button asChild variant="outline" className="min-h-11 px-3 text-xs">
                          <a href={contactConfig.resume.href} download={contactConfig.resume.filename}><Download />Download CV</a>
                        </Button>
                      </div>
                    </span>
                  </div>
                </div>

                <footer className="mt-8 border-t border-border pt-5 text-[9px] font-semibold uppercase tracking-[0.14em] text-muted-foreground">JEFF.ARCHIVE / Contact</footer>
              </div>
            </MotionContent>
          </DialogPrimitive.Portal>
        )}
      </AnimatePresence>
    </DialogPrimitive.Root>
  );
}
