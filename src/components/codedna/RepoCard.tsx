import type { Repo } from "@/lib/codedna/github";
import { toShares, formatPercent } from "@/lib/codedna/languages";
import { LanguageBar } from "./LanguageBar";

export function RepoCard({
  repo,
  selected,
  hidden,
  onSelect,
  onToggleHidden,
}: {
  repo: Repo;
  selected: boolean;
  hidden: boolean;
  onSelect: () => void;
  onToggleHidden: () => void;
}) {
  const shares = toShares(repo.languages);
  return (
    <div className="relative">
    <button
      onClick={onSelect}
      aria-pressed={selected}
      className={`w-full rounded-xl border p-3 text-left transition ${hidden ? "opacity-40" : ""} ${
        selected ? "border-primary/60 bg-primary/10" : "border-border bg-card hover:border-primary/40"
      }`}
    >
      <div className="flex items-center justify-between gap-2">
        <span className="truncate font-mono text-sm font-medium">{repo.name}</span>
        <span className="mr-8 text-xs text-muted-foreground">★ {repo.stars}</span>
      </div>
      <div className="mt-2">
        {shares.length ? <LanguageBar shares={shares} /> : <p className="text-xs text-muted-foreground/60">Aucun code détecté</p>}
      </div>
      <p className="mt-2 truncate text-xs text-muted-foreground">
        {shares.slice(0, 3).map((s) => `${s.name} ${formatPercent(s.percent)}`).join(" · ")}
      </p>
    </button>
    <button
      onClick={onToggleHidden}
      title={hidden ? "Réintégrer dans les statistiques" : "Masquer des statistiques"}
      aria-label={hidden ? `Réintégrer ${repo.name}` : `Masquer ${repo.name}`}
      className="absolute right-2 top-2 rounded-md px-1.5 py-0.5 text-xs text-muted-foreground transition hover:bg-muted hover:text-foreground"
    >
      {hidden ? "Afficher" : "Masquer"}
    </button>
    </div>
  );
}

