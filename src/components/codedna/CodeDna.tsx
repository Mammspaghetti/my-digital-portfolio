import { useEffect } from "react";
import { useAnalysis } from "@/lib/codedna/useAnalysis";
import { SearchForm } from "./SearchForm";
import { AnalysisStatus } from "./AnalysisStatus";
import { Dashboard } from "./Dashboard";
import { Compare } from "./Compare";

const DEFAULT_USER = "MammSpaghetti";

export function CodeDna() {
  const a = useAnalysis();
  const b = useAnalysis();
  const { run: runA } = a;

  useEffect(() => {
    // Chargement initial : la recherche gère elle-même ses états.
    runA(DEFAULT_USER);
  }, [runA]);

  return (
    <div className="flex w-full flex-col items-center gap-8">
      <div className="flex w-full flex-col items-center gap-3">
        <SearchForm onSearch={a.run} loading={a.loading} initialValue={DEFAULT_USER} accent="violet" />
        <SearchForm
          onSearch={b.run}
          loading={b.loading}
          placeholder="Comparer avec… (pseudo GitHub)"
          submitLabel="Comparer"
          accent="cyan"
        />
      </div>
      <AnalysisStatus loading={a.loading} progress={a.progress} error={a.error} />
      <AnalysisStatus loading={b.loading} progress={b.progress} error={b.error} />
      {a.repos && b.repos && a.username && b.username && (
        <Compare
          a={{ name: a.username, repos: a.repos, visible: a.visible, hidden: a.hidden, onToggle: a.toggle }}
          b={{ name: b.username, repos: b.repos, visible: b.visible, hidden: b.hidden, onToggle: b.toggle }}
        />
      )}
      {a.repos && <Dashboard repos={a.repos} hidden={a.hidden} onToggle={a.toggle} onShowAll={a.showAll} />}
    </div>
  );
}
