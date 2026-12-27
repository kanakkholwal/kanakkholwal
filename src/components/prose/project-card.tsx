import { useProjects } from "@/lib/content";
import { EmbedCard } from "./card";

/** `::project{id="..."}`: a card linking to another project's page on this site. */
export function ProjectCard({ id = "" }: { id?: string }) {
  const project = useProjects().find((p) => p.id === id);
  if (!project) return null;
  return (
    <EmbedCard
      href={`/projects/${project.id}`}
      icon="rocket"
      title={project.title}
      detail={project.description}
      meta={project.dates}
    />
  );
}
