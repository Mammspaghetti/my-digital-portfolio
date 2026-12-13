import type { Repo } from "./github";
import { mergeBytes, toShares, type LanguageShare } from "./languages";

export interface Summary {
  projects: number;
  languages: number;
  stars: number;
  bytes: number;
  main: string;
  shares: LanguageShare[];
}

export function summarize(repos: Repo[]): Summary {
  const own = repos.filter((r) => !r.fork);
  const merged = mergeBytes(own.map((r) => r.languages));
  const shares = toShares(merged);
  return {
    projects: own.length,
    languages: shares.length,
    stars: own.reduce((a, r) => a + r.stars, 0),
    bytes: Object.values(merged).reduce((a, b) => a + b, 0),
    main: shares[0]?.name ?? "—",
    shares,
  };
}

export function formatBytes(b: number): string {
  if (b >= 1e6) return `${(b / 1e6).toFixed(1)} Mo`;
  if (b >= 1e3) return `${Math.round(b / 1e3)} Ko`;
  return `${b} o`;
}
