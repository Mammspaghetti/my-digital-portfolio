import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { fetchUserRepos, GithubError, type Repo } from "./github";

export function useAnalysis() {
  const [username, setUsername] = useState<string | null>(null);
  const [repos, setRepos] = useState<Repo[] | null>(null);
  const [loading, setLoading] = useState(false);
  const [progress, setProgress] = useState<[number, number]>([0, 0]);
  const [error, setError] = useState<string | null>(null);
  const [hidden, setHidden] = useState<ReadonlySet<string>>(new Set());
  const abort = useRef<AbortController | null>(null);

  const run = useCallback(async (user: string) => {
    abort.current?.abort();
    const ctrl = new AbortController();
    abort.current = ctrl;
    setUsername(user);
    setLoading(true);
    setError(null);
    setRepos(null);
    setHidden(new Set());
    setProgress([0, 0]);
    try {
      const result = await fetchUserRepos(user, (d, t) => setProgress([d, t]), ctrl.signal);
      setRepos(result);
    } catch (e) {
      if ((e as Error).name === "AbortError") return;
      setError(e instanceof GithubError ? e.message : "Une erreur inattendue est survenue.");
    } finally {
      if (abort.current === ctrl) setLoading(false);
    }
  }, []);

  const toggle = useCallback((name: string) => {
    setHidden((prev) => {
      const next = new Set(prev);
      if (!next.delete(name)) next.add(name);
      return next;
    });
  }, []);
  const showAll = useCallback(() => setHidden(new Set()), []);

  /** Repos pris en compte dans les stats : hors forks et hors projets masqués. */
  const visible = useMemo(
    () => (repos ?? []).filter((r) => !r.fork && !hidden.has(r.name)),
    [repos, hidden],
  );

  useEffect(() => () => abort.current?.abort(), []);

  return { username, repos, visible, hidden, toggle, showAll, loading, progress, error, run };
}
