import * as Dialog from "@radix-ui/react-dialog";
import { useEffect, useRef, useState } from "react";
import { Download, ExternalLink, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { contactConfig, externalContactLinkProps } from "@/lib/contact";

export function ResumeViewer() {
  const pages = useRef<HTMLDivElement>(null);
  const [status, setStatus] = useState<"loading" | "ready" | "error">("loading");

  useEffect(() => {
    let cancelled = false;
    let dispose: (() => void) | undefined;
    async function renderPdf() {
      try {
        const [pdfjs, worker] = await Promise.all([
          import("pdfjs-dist"),
          import("pdfjs-dist/build/pdf.worker.min.mjs?url"),
        ]);
        if (cancelled) return;
        pdfjs.GlobalWorkerOptions.workerSrc = worker.default;
        const task = pdfjs.getDocument({ url: contactConfig.resume.href });
        dispose = () => { void task.destroy().catch(() => {}); };
        const pdf = await task.promise;
        for (let number = 1; number <= pdf.numPages; number += 1) {
          if (cancelled || !pages.current) return;
          const page = await pdf.getPage(number);
          if (cancelled || !pages.current) return;
          const canvas = document.createElement("canvas");
          const viewport = page.getViewport({ scale: 1.8 });
          canvas.width = Math.ceil(viewport.width);
          canvas.height = Math.ceil(viewport.height);
          canvas.setAttribute("role", "img");
          canvas.setAttribute("aria-label", `Résumé page ${number} of ${pdf.numPages}`);
          canvas.className = "block h-auto w-full";
          pages.current.appendChild(canvas);
          await page.render({ canvas, viewport }).promise;
        }
        if (!cancelled) setStatus("ready");
      } catch {
        if (!cancelled) setStatus("error");
      }
    }
    void renderPdf();
    return () => { cancelled = true; dispose?.(); };
  }, []);

  return (
    <Dialog.Portal>
      <Dialog.Overlay className="contact-backdrop fixed inset-0 z-[110]" />
      <Dialog.Content className="resume-window fixed z-[120] flex flex-col overflow-hidden rounded-2xl border border-border bg-paper text-foreground outline-none">
        <div className="flex shrink-0 flex-wrap items-center gap-2 border-b border-border px-3 py-2 sm:px-4">
          <Dialog.Close asChild>
            <Button variant="ghost" size="icon" className="h-11 w-11 shrink-0 rounded-full bg-experience-close" aria-label="Close résumé viewer" title="Close résumé viewer"><X size={18} /></Button>
          </Dialog.Close>
          <Dialog.Title className="mr-auto text-sm font-semibold">Résumé / CV</Dialog.Title>
          <Button asChild variant="ghost" className="h-11 px-3 text-xs">
            <a href={contactConfig.resume.href} {...externalContactLinkProps} aria-label="Open PDF in a new tab"><ExternalLink />Open PDF</a>
          </Button>
          <Button asChild variant="outline" className="h-11 px-3 text-xs">
            <a href={contactConfig.resume.href} download={contactConfig.resume.filename}><Download />Download CV</a>
          </Button>
          <Dialog.Description className="sr-only">Jeff's original three-page résumé. Open PDF in a new tab is available as an alternative to the inline viewer.</Dialog.Description>
        </div>
        <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain bg-experience-neutral p-2 sm:p-5" tabIndex={0} aria-label="Résumé pages">
          {status !== "ready" && <p role="status" className="py-4 text-center text-sm text-muted-foreground">{status === "loading" ? "Loading résumé…" : "The PDF could not be displayed. Open PDF to view the original document."}</p>}
          <div ref={pages} className="mx-auto flex max-w-[900px] flex-col gap-4" aria-busy={status === "loading"} />
        </div>
      </Dialog.Content>
    </Dialog.Portal>
  );
}