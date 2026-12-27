import { type CSSProperties, useState } from "react";
import { Icon } from "@/components/icons";
import { ProjectGrid } from "@/components/projects/project-grid";
import { ProjectList } from "@/components/projects/project-list";
import { Page, PageHeader } from "@/components/site/page";
import { RollingDigits } from "@/components/text/rolling-digits";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group/toggle-group";
import { type ProjectType, useProjects } from "@/lib/content";
import { PROJECT_CATEGORIES } from "@/lib/project-categories";

type View = "list" | "grid";

function Projects({ view, projects }: { view: View; projects: ProjectType[] }) {
  return view === "list" ? <ProjectList projects={projects} /> : <ProjectGrid projects={projects} />;
}

export default function ProjectsShowcase() {
  const projects = useProjects();
  const [view, setView] = useState<View>("list");
  const [category, setCategory] = useState("all");

  const groups = PROJECT_CATEGORIES.map((name) => ({
    name,
    items: projects.filter((p) => p.category === name),
  })).filter((g) => g.items.length);
  const shown = category === "all" ? projects : projects.filter((p) => p.category === category);

  return (
    <Page>
      <PageHeader
        title="projects."
        eyebrow={
          <>
            <RollingDigits value={shown.length} /> {shown.length === 1 ? "project" : "projects"}
          </>
        }
        description="Products, libraries, tools and experiments I've built end to end, from the ones I run today to the first things I shipped."
      />

      <div className="rise flex flex-col gap-5" style={{ "--i": 1 } as CSSProperties}>
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="-mx-1 max-w-full overflow-x-auto px-1">
            <ToggleGroup
              label="Filter by category"
              variant="outline"
              size="sm"
              value={category}
              onValueChange={(v) => v && setCategory(v as string)}
            >
              <ToggleGroupItem value="all">All</ToggleGroupItem>
              {groups.map((g) => (
                <ToggleGroupItem key={g.name} value={g.name} className="whitespace-nowrap">
                  {g.name}
                </ToggleGroupItem>
              ))}
            </ToggleGroup>
          </div>

          <ToggleGroup
            label="Layout"
            variant="outline"
            size="sm"
            value={view}
            onValueChange={(v) => v && setView(v as View)}
          >
            <ToggleGroupItem value="list" aria-label="List">
              <Icon name="list" />
              <span className="max-sm:sr-only">List</span>
            </ToggleGroupItem>
            <ToggleGroupItem value="grid" aria-label="Grid">
              <Icon name="layout-grid" />
              <span className="max-sm:sr-only">Grid</span>
            </ToggleGroupItem>
          </ToggleGroup>
        </div>

        {category === "all" ? (
          <div className="flex flex-col gap-10">
            {groups.map((g) => (
              <section key={g.name} aria-label={g.name} className="flex flex-col gap-2">
                <h2 className="flex items-baseline gap-2 font-medium text-foreground text-sm">
                  {g.name}
                  <span className="font-normal text-muted-foreground text-xs tabular-nums">{g.items.length}</span>
                </h2>
                <Projects view={view} projects={g.items} />
              </section>
            ))}
          </div>
        ) : (
          <Projects view={view} projects={shown} />
        )}
      </div>
    </Page>
  );
}
