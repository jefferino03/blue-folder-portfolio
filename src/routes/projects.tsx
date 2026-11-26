import { createFileRoute } from "@tanstack/react-router";
import { ProjectsArchive } from "@/components/projects/ProjectsArchive";

export const Route = createFileRoute("/projects")({
  head: () => ({
    meta: [
      { title: "Projects — JEFF.ARCHIVE" },
      { name: "description", content: "Browse Jeff's publication archive of filmmaking, short-form video, zines, design, photography and fashion projects." },
      { property: "og:title", content: "Projects — JEFF.ARCHIVE" },
      { property: "og:description", content: "An interactive bookshelf of six creative publications, including a full-width photography gallery." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ProjectsArchive,
});
