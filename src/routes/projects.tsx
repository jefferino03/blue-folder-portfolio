import { createFileRoute } from "@tanstack/react-router";
import { ProjectsArchive } from "@/components/projects/ProjectsArchive";

export const Route = createFileRoute("/projects")({
  head: () => ({
    meta: [
      { title: "Projects — JEFF.ARCHIVE" },
      { name: "description", content: "Browse Jeff's CD archive of filmmaking, short-form video, craft, design and photography projects." },
      { property: "og:title", content: "Projects — JEFF.ARCHIVE" },
      { property: "og:description", content: "An interactive collection of creative projects, including a full-width photography gallery." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ProjectsArchive,
});
