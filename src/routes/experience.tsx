import { createFileRoute } from "@tanstack/react-router";
import { ExperienceArchive } from "@/components/experience/ExperienceArchive";

export const Route = createFileRoute("/experience")({
  head: () => ({ meta: [
    { title: "Experience — JEFF.ARCHIVE" },
    { name: "description", content: "Jeff's professional archive: Marina Bay Sands, Motul Asia Pacific, Hogarth / L'Oréal and Artdecor Design Studio." },
    { property: "og:title", content: "Experience — JEFF.ARCHIVE" },
    { property: "og:description", content: "Explore Jeff's marketing, storytelling and creative production experience." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary_large_image" },
  ] }),
  component: ExperienceArchive,
});