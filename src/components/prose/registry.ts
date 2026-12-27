import type { ComponentRegistry } from "@docvia/core/react";
import type { ComponentType } from "react";
import { Callout } from "./callout";
import { Details } from "./details";
import { GithubRepo } from "./github-repo";
import { Mermaid } from "./mermaid";
import { NpmPackage } from "./npm-package";
import { ProjectCard } from "./project-card";
import { Stats } from "./stats";
import { Steps } from "./steps";

// biome-ignore lint/suspicious/noExplicitAny: directive attributes arrive untyped from Markdown.
const COMPONENTS: Record<string, ComponentType<any>> = {
  callout: Callout,
  details: Details,
  "github-repo": GithubRepo,
  Mermaid,
  "npm-package": NpmPackage,
  project: ProjectCard,
  stats: Stats,
  steps: Steps,
};

/** Directive name to component, for `:::name` and `::name` in posts. Unknown names render docvia's error box. */
export const registry: ComponentRegistry = {
  resolve: (name) => (COMPONENTS[name] ? { component: COMPONENTS[name] } : null),
};
