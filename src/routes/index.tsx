import { createFileRoute } from "@tanstack/react-router";
import { appConfig } from "root/project.config";
import { Activity } from "@/components/home/activity";
import { Experience } from "@/components/home/experience";
import { Hero } from "@/components/home/hero";
import { OpenSource } from "@/components/home/open-source";
import { Stack } from "@/components/home/stack";
import { WorkWithMe } from "@/components/home/work-with-me";
import { ProjectList } from "@/components/projects/project-list";
import { ArrowLink } from "@/components/site/link";
import { Page, Section } from "@/components/site/page";
import { ErrorBoundary } from "@/components/utils/error-boundary";
import { PostList } from "@/components/writing/post-list";
import { useProjects } from "@/lib/content";
import { OG_VERSION } from "~/og/version";
import { getDocsIndex, getWorkBodies } from "~/server/content";
import { getHomeData } from "~/server/home";
import { seo } from "~/utils/seo";
import { profilePage } from "~/utils/structured-data";

export const Route = createFileRoute("/")({
  loader: async () => {
    const [home, docs, workBodies] = await Promise.all([getHomeData(), getDocsIndex(), getWorkBodies()]);
    return { home, docs: docs.slice(0, 4), workBodies };
  },
  staleTime: 5 * 60_000,
  head: () => ({
    ...seo({
      title: `${appConfig.displayName} | ${appConfig.role}`,
      description: appConfig.description,
      path: "/",
      image: `/opengraph-image?v=${OG_VERSION}`,
      keywords: appConfig.keywords,
      jsonLd: [profilePage],
    }),
  }),
  component: HomePage,
});

function HomePage() {
  const { home, docs, workBodies } = Route.useLoaderData();
  const projects = useProjects();

  return (
    <Page className="flex flex-col gap-16 lg:gap-12">
      <div className="flex flex-col gap-10">
        <Hero />
        <ErrorBoundary>
          <Activity days={home.calendar} />
        </ErrorBoundary>
      </div>

      <Section
        id="projects"
        icon="rocket"
        title="projects."
        description="Things I've built and shipped."
        meta={projects.length}
        index={3}
        action={
          <ArrowLink href="/projects" className="text-sm">
            All projects
          </ArrowLink>
        }
      >
        <ProjectList projects={projects.slice(0, 5)} />
      </Section>

      <Section
        id="experience"
        icon="briefcase"
        title="experience."
        description="Where I've worked and what I owned."
        index={4}
      >
        <ErrorBoundary>
          <Experience bodies={workBodies} />
        </ErrorBoundary>
      </Section>

      <Section
        id="work-with-me"
        icon="briefcase"
        title="work with me."
        description="Areas I have worked in, if you are hiring or building."
        index={5}
      >
        <WorkWithMe />
      </Section>

      <Section
        id="stack"
        icon="layers"
        title="stack."
        description="What I reach for."
        index={5}
        action={
          <ArrowLink href="/tech-stack" className="text-sm">
            All tools
          </ArrowLink>
        }
      >
        <Stack />
      </Section>

      {docs.length ? (
        <Section
          id="writing"
          icon="pen"
          title="writing."
          description="Notes on systems I've had to figure out."
          index={5}
          action={
            <ArrowLink href="/docs" className="text-sm">
              All writing
            </ArrowLink>
          }
        >
          <PostList
            posts={docs.map((d) => ({
              url: d.url,
              title: d.title,
              description: d.description,
              date: d.updated ?? d.date,
            }))}
          />
        </Section>
      ) : null}

      {home.github ? (
        <Section
          id="open-source"
          icon="brand-github"
          title="open source."
          description="Public work, counted."
          index={6}
          action={
            <ArrowLink href="/stats" className="text-sm">
              Stats
            </ArrowLink>
          }
        >
          <OpenSource
            github={home.github}
            projects={home.stats.projects}
            calendar={home.calendar}
            activity={home.activity}
          />
        </Section>
      ) : null}
    </Page>
  );
}
