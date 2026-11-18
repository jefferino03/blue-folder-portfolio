import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { sections } from "@/lib/sections";

export const Route = createFileRoute("/$section")({
  loader: ({ params }) => {
    const s = sections.find((x) => x.slug === params.section);
    if (!s) throw notFound();
    return { label: s.label, color: s.color };
  },
  head: ({ loaderData }) => ({
    meta: loaderData
      ? [
          { title: `${loaderData.label} — JEFF.ARCHIVE` },
          { name: "description", content: `Jeff's ${loaderData.label} file.` },
          { property: "og:title", content: `${loaderData.label} — JEFF.ARCHIVE` },
          { property: "og:description", content: `Jeff's ${loaderData.label} file.` },
          { property: "og:type", content: "website" },
          { name: "twitter:card", content: "summary_large_image" },
        ]
      : [{ title: "Unavailable" }, { name: "robots", content: "noindex" }],
  }),
  component: SectionPage,
});

function SectionPage() {
  const { label, color } = Route.useLoaderData();
  return (
    <main className="min-h-screen px-6 py-8 sm:px-12">
      <Link to="/" className="text-sm font-semibold tracking-[0.2em] hover:text-primary">← JEFF.ARCHIVE</Link>
      <div className="mx-auto mt-20 max-w-3xl">
        <div className={`relative rounded-[28px] ${color} paper-texture shadow-folder p-10 sm:p-16`}>
          <div className={`absolute left-10 -top-6 h-8 w-40 rounded-t-2xl ${color} paper-texture`} />
          <h1 className="font-serif text-6xl sm:text-8xl">{label}</h1>
          <p className="mt-6 text-lg">This file is still being filled in. Check back soon.</p>
        </div>
      </div>
    </main>
  );
}
