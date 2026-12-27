import { defineDocs } from "@docvia/core/source/macro";
import { docSchema, projectSchema, workSchema } from "./content.schema";

// Docvia evaluates this module on its own to read the schemas, so it stays free of server-only imports.
export const docs = defineDocs({ dir: "content", docs: { schema: docSchema } });
export const workExperiences = defineDocs({ dir: "src/resume/work", docs: { schema: workSchema } });
export const projects = defineDocs({ dir: "src/resume/projects", docs: { schema: projectSchema } });
