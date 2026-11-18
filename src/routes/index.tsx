import { createFileRoute } from "@tanstack/react-router";
import { ArchiveFolder } from "@/components/Folder";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "JEFF.ARCHIVE — Portfolio" },
      { name: "description", content: "Hello, I'm Jeff. Open my archive to browse experience, projects and more." },
      { property: "og:title", content: "JEFF.ARCHIVE — Portfolio" },
      { property: "og:description", content: "A personal digital archive by Jeff." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <main className="archive-home min-h-screen px-6 py-8 sm:px-12">
      <header className="flex items-center justify-between text-sm font-semibold tracking-[0.2em]">
        <span>JEFF.ARCHIVE</span>
        <span className="text-muted-foreground">EST. 2026</span>
      </header>
      <section className="mx-auto mt-10 max-w-6xl">
        <h1 className="portfolio-heading font-serif leading-[0.85]">Portfolio</h1>
        <p className="mt-4 max-w-md text-lg text-muted-foreground sm:ml-2">
          <span className="font-semibold text-foreground">Hello, I'm Jeff.</span> A small archive of things I've made, done and kept.
        </p>
      </section>
      <section className="archive-stage mx-auto max-w-6xl" aria-label="Archive">
        <ArchiveFolder />
      </section>
    </main>
  );
}
