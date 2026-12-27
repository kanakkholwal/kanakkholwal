import { useEffect, useState } from "react";
import { EmbedCard } from "./card";

type Repo = { description: string | null; stargazers_count: number; language: string | null };

const compact = new Intl.NumberFormat("en-US", { notation: "compact", maximumFractionDigits: 1 });

/** `::github-repo{owner="..." repo="..."}`: a repo card; stars and description fill in after mount. */
export function GithubRepo({ owner = "kanakkholwal", repo = "" }: { owner?: string; repo?: string }) {
  const [data, setData] = useState<Repo | null>(null);

  useEffect(() => {
    const ctrl = new AbortController();
    fetch(`https://api.github.com/repos/${owner}/${repo}`, { signal: ctrl.signal })
      .then((r) => (r.ok ? (r.json() as Promise<Repo>) : null))
      .then(setData)
      .catch(() => {});
    return () => ctrl.abort();
  }, [owner, repo]);

  return (
    <EmbedCard
      href={`https://github.com/${owner}/${repo}`}
      icon="brand-github"
      title={`${owner}/${repo}`}
      detail={data?.description ?? data?.language ?? "View on GitHub"}
      meta={data ? `${compact.format(data.stargazers_count)} stars` : null}
    />
  );
}
