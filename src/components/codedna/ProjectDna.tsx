import { useEffect, useRef, useState } from "react";
import { useInView } from "framer-motion";
import { Dna } from "lucide-react";
import { fetchRepoLanguages } from "@/lib/codedna/github";
import { formatPercent, languageColor, toShares, type LanguageShare } from "@/lib/codedna/languages";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { LanguageBar } from "./LanguageBar";
import { LanguageList } from "./LanguageList";
import { LanguagePie } from "./LanguagePie";

interface Props {
  title: string;
  githubUrl?: string;
}

/** Petit panneau CodeDNA affiché sous une carte projet : camembert + top 3 des langages. */
export function ProjectDna({ title, githubUrl }: Props) {
  const ref = useRef<HTMLButtonElement>(null);
  // On n'interroge GitHub que lorsque la carte devient visible (limite de 60 requêtes/h).
  const visible = useInView(ref, { once: true, margin: "200px" });
  const [shares, setShares] = useState<LanguageShare[] | null>(null);
  const [error, setError] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!visible || !githubUrl) return;
    let cancelled = false;
    fetchRepoLanguages(githubUrl)
      .then((l) => !cancelled && setShares(toShares(l)))
      .catch(() => !cancelled && setError(true));
    return () => {
      cancelled = true;
    };
  }, [visible, githubUrl]);

  const top = shares?.slice(0, 3) ?? [];

  // Pas de repository GitHub connu : on l'indique sans interroger l'API.
  if (!githubUrl) {
    return (
      <div className="mt-4 flex items-center gap-2 rounded-md border border-dashed border-border p-3 text-xs text-muted-foreground">
        <Dna className="size-3" />
        CodeDNA non disponible
      </div>
    );
  }

  return (
    <>
      <button
        ref={ref}
        type="button"
        disabled={!shares?.length}
        onClick={() => setOpen(true)}
        className="mt-4 flex w-full items-center gap-3 rounded-md border border-border bg-background/40 p-2 text-left transition-colors enabled:hover:border-primary/50 enabled:hover:bg-background/70 disabled:cursor-default"
        aria-label={`Ouvrir l'analyse CodeDNA de ${title}`}
      >
        {shares?.length ? (
          <>
            <div className="shrink-0 [&_svg]:size-14">
              <LanguagePie shares={shares} />
            </div>
            <ul className="min-w-0 flex-1 space-y-0.5 text-xs">
              {top.map((s) => (
                <li key={s.name} className="flex items-center gap-2">
                  <span className="size-2 shrink-0 rounded-full" style={{ background: languageColor(s.name) }} />
                  <span className="flex-1 truncate">{s.name}</span>
                  <span className="font-mono text-muted-foreground">{formatPercent(s.percent)}</span>
                </li>
              ))}
            </ul>
            <span className="flex shrink-0 items-center gap-1 text-[10px] text-primary">
              <Dna className="size-3" /> CodeDNA
            </span>
          </>
        ) : (
          <span className="flex items-center gap-2 p-1 text-xs text-muted-foreground">
            <Dna className="size-3" />
            {error ? "CodeDNA non disponible" : shares ? "Aucun code détecté" : "Analyse CodeDNA…"}
          </span>
        )}
      </button>

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle className="font-mono">CodeDNA · {title}</DialogTitle>
            <DialogDescription>Répartition des langages du repository.</DialogDescription>
          </DialogHeader>
          {shares && (
            <>
              <LanguageBar shares={shares} />
              <div className="grid items-center gap-6 md:grid-cols-[auto_1fr]">
                <div className="mx-auto">
                  <LanguagePie shares={shares} />
                </div>
                <LanguageList shares={shares} />
              </div>
            </>
          )}
          {/* Étape 2 : analyse détaillée (architecture, qualité, historique…) */}
          <p className="text-xs text-muted-foreground">Analyse détaillée à venir.</p>
          <a href={githubUrl} target="_blank" rel="noreferrer" className="text-sm text-primary hover:underline">
            Voir sur GitHub ↗
          </a>
        </DialogContent>
      </Dialog>
    </>
  );
}
