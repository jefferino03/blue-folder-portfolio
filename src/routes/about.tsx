import { createFileRoute } from "@tanstack/react-router";
import { AboutArchive } from "@/components/about/AboutArchive";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About Me — JEFF.ARCHIVE" },
      { name: "description", content: "Open Jeff's personal dossier: an introduction, professional interests and creative life beyond the résumé." },
      { property: "og:title", content: "About Me — JEFF.ARCHIVE" },
      { property: "og:description", content: "A warm personal dossier about Jeff, his storytelling interests and creative pursuits." },
      { property: "og:type", content: "profile" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: AboutArchive,
});
