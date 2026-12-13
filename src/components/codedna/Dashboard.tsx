import { useState } from "react";
import type { Repo } from "@/lib/codedna/github";
import { summarize } from "@/lib/codedna/summary";
import { StatCard } from "./StatCard";
import { LanguageBar } from "./LanguageBar";
import { LanguagePie } from "./LanguagePie";
import { LanguageList } from "./LanguageList";
import { RepoCard } from "./RepoCard";
import { RepoDetail } from "./RepoDetail";

export function Dashboard({
  repos,
  hidden,
  onToggle,
  onShowAll,
}: {
  repos: Repo[];
  hidden: ReadonlySet<string>;
  onToggle: (name: string) => void;
  onShowAll: () => void;
}) {
  const [selected, setSelected] = useState<string | null>(null);
  const own = repos.filter((r) => !r.fork);
  const { projects, languages, main, shares } = summarize(own.filter((r) => !hidden.has(r.name)));
  const current = own.find((r) => r.name === selected) ?? own[0];

  if (!own.length) return <p className="text-muted-foreground">Aucun repository public à analyser.</p>;

  return (
    <div className="w-full animate-[fadeIn_0.5s_ease-out] space-y-8">
      <div className="grid gap-4 sm:grid-cols-3">
        <StatCard label="Projets analysés" value={projects} />
        <StatCard label="Langage principal" value={main} />
        <StatCard label="Langages utilisés" value={languages} />
      </div>

      {shares.length ? (
        <section className="rounded-xl border border-border bg-card p-6">
          <h2 className="mb-4 text-sm font-medium text-muted-foreground">Répartition globale</h2>
          <LanguageBar shares={shares} />
          <div className="mt-6 grid items-center gap-8 md:grid-cols-[auto_1fr]">
            <div className="mx-auto"><LanguagePie shares={shares} /></div>
            <LanguageList shares={shares} />
          </div>
        </section>
      ) : (
        <p className="text-muted-foreground">Aucun projet avec du code : réaffichez-en au moins un.</p>
      )}

      <section>
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-sm font-medium text-muted-foreground">Projet par projet</h2>
          {hidden.size > 0 && (
            <button onClick={onShowAll} className="text-xs text-primary hover:underline">
              {hidden.size} masqué{hidden.size > 1 ? "s" : ""} · tout réafficher
            </button>
          )}
        </div>
        <div className="grid items-start gap-4 lg:grid-cols-[320px_1fr]">
          <div className="max-h-[640px] space-y-2 overflow-y-auto pr-1">
            {own.map((r) => (
              <RepoCard
                key={r.name}
                repo={r}
                selected={r.name === current.name}
                hidden={hidden.has(r.name)}
                onSelect={() => setSelected(r.name)}
                onToggleHidden={() => onToggle(r.name)}
              />
            ))}
          </div>
          <RepoDetail repo={current} />
        </div>
      </section>
    </div>
  );
}
