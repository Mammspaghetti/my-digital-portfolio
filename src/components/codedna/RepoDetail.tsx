import type { Repo } from "@/lib/codedna/github";
import { toShares } from "@/lib/codedna/languages";
import { LanguageBar } from "./LanguageBar";
import { LanguagePie } from "./LanguagePie";
import { LanguageList } from "./LanguageList";

export function RepoDetail({ repo }: { repo: Repo }) {
  const shares = toShares(repo.languages);
  return (
    <div key={repo.name} className="animate-[fadeIn_0.3s_ease-out] rounded-xl border border-border bg-card p-6">
      <div className="flex items-start justify-between gap-4">
        <div>
          <h3 className="font-mono text-lg font-semibold">{repo.name}</h3>
          {repo.description && <p className="mt-1 text-sm text-muted-foreground">{repo.description}</p>}
        </div>
        <a href={repo.htmlUrl} target="_blank" rel="noreferrer" className="shrink-0 text-sm text-primary hover:underline">
          Voir sur GitHub ↗
        </a>
      </div>
      {shares.length ? (
        <>
          <div className="mt-5"><LanguageBar shares={shares} /></div>
          <div className="mt-6 grid items-center gap-8 md:grid-cols-[auto_1fr]">
            <div className="mx-auto"><LanguagePie shares={shares} /></div>
            <LanguageList shares={shares} />
          </div>
        </>
      ) : (
        <p className="mt-5 text-sm text-muted-foreground">Aucun code détecté dans ce projet.</p>
      )}
    </div>
  );
}
