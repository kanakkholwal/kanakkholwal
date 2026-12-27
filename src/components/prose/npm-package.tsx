import { useEffect, useState } from "react";
import { CopyButton } from "@/components/ui/copy-button";
import { EmbedCard } from "./card";

const compact = new Intl.NumberFormat("en-US", { notation: "compact", maximumFractionDigits: 1 });

/** `::npm-package{name="..."}`: the package card plus a copyable install line; weekly downloads load after mount. */
export function NpmPackage({ name = "" }: { name?: string }) {
  const [downloads, setDownloads] = useState<number | null>(null);
  const install = `npm i ${name}`;

  useEffect(() => {
    const ctrl = new AbortController();
    fetch(`https://api.npmjs.org/downloads/point/last-week/${name}`, { signal: ctrl.signal })
      .then((r) => (r.ok ? (r.json() as Promise<{ downloads: number }>) : null))
      .then((d) => setDownloads(d?.downloads ?? null))
      .catch(() => {});
    return () => ctrl.abort();
  }, [name]);

  return (
    <div className="not-prose my-6 flex flex-col gap-1">
      <EmbedCard
        href={`https://www.npmjs.com/package/${name}`}
        icon="brand-npm"
        title={name}
        detail="Published on npm"
        meta={downloads !== null ? `${compact.format(downloads)} / week` : null}
        className="my-0"
      />
      <div className="flex items-center justify-between gap-3 rounded-xl bg-card py-1 pr-1 pl-4 text-sm">
        <code className="truncate text-foreground">{install}</code>
        <CopyButton text={install} aria-label={`Copy ${install}`} />
      </div>
    </div>
  );
}
