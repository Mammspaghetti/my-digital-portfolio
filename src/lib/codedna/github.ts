import type { LanguageBytes } from "./languages";

export interface Repo {
  name: string;
  htmlUrl: string;
  description: string | null;
  stars: number;
  fork: boolean;
  languages: LanguageBytes;
}

export class GithubError extends Error {}

const API = "https://api.github.com";
const MAX_PAGES = 3; // 300 repos max
const CONCURRENCY = 6;

async function gh<T>(url: string, signal?: AbortSignal): Promise<T> {
  let res: Response;
  try {
    res = await fetch(url, {
      headers: { Accept: "application/vnd.github+json" },
      signal,
    });
  } catch (e) {
    if ((e as Error).name === "AbortError") throw e;
    throw new GithubError("Impossible de joindre GitHub. Vérifiez votre connexion.");
  }
  if (res.ok) return res.json();
  if (res.status === 404) throw new GithubError("Utilisateur GitHub introuvable.");
  if (
    res.status === 429 ||
    (res.status === 403 && res.headers.get("x-ratelimit-remaining") === "0")
  ) {
    const reset = Number(res.headers.get("x-ratelimit-reset"));
    const when = reset
      ? ` Réessayez vers ${new Date(reset * 1000).toLocaleTimeString("fr-FR")}.`
      : "";
    throw new GithubError(`Limite de requêtes GitHub atteinte.${when}`);
  }
  throw new GithubError(`Erreur GitHub (${res.status}).`);
}

interface ApiRepo {
  name: string;
  html_url: string;
  description: string | null;
  stargazers_count: number;
  fork: boolean;
  languages_url: string;
}

const CACHE_TTL = 60 * 60 * 1000; // 1 h : évite de consommer le quota GitHub (60 req/h)

function readCache<T>(key: string): T | null {
  try {
    const raw = localStorage.getItem(`codedna:${key}`);
    if (!raw) return null;
    const { t, v } = JSON.parse(raw);
    return Date.now() - t < CACHE_TTL ? (v as T) : null;
  } catch {
    return null;
  }
}

function writeCache(key: string, v: unknown) {
  try {
    localStorage.setItem(`codedna:${key}`, JSON.stringify({ t: Date.now(), v }));
  } catch {
    /* stockage plein ou indisponible : le cache est facultatif */
  }
}

export async function fetchUserRepos(
  username: string,
  onProgress?: (done: number, total: number) => void,
  signal?: AbortSignal,
): Promise<Repo[]> {
  const key = `user:${username.toLowerCase()}`;
  const cached = readCache<Repo[]>(key);
  if (cached) {
    onProgress?.(cached.length, cached.length);
    return cached;
  }
  const repos = await fetchUserReposFromApi(username, onProgress, signal);
  writeCache(key, repos);
  return repos;
}

async function fetchUserReposFromApi(
  username: string,
  onProgress?: (done: number, total: number) => void,
  signal?: AbortSignal,
): Promise<Repo[]> {
  const list: ApiRepo[] = [];
  for (let page = 1; page <= MAX_PAGES; page++) {
    const batch = await gh<ApiRepo[]>(
      `${API}/users/${encodeURIComponent(username)}/repos?type=owner&per_page=100&page=${page}`,
      signal,
    );
    list.push(...batch);
    if (batch.length < 100) break;
  }

  // Les forks sont exclus des stats : inutile de les interroger.
  const repos = list.filter((r) => !r.fork);
  const out: Repo[] = new Array(repos.length);
  let next = 0;
  let done = 0;
  onProgress?.(0, repos.length);

  async function worker() {
    while (next < repos.length) {
      const i = next++;
      const r = repos[i];
      const languages = await gh<LanguageBytes>(r.languages_url, signal);
      out[i] = {
        name: r.name,
        htmlUrl: r.html_url,
        description: r.description,
        stars: r.stargazers_count,
        fork: r.fork,
        languages,
      };
      onProgress?.(++done, repos.length);
    }
  }
  await Promise.all(Array.from({ length: Math.min(CONCURRENCY, repos.length) }, worker));
  return out;
}

const languagesCache = new Map<string, Promise<LanguageBytes>>();

/** Langages d'un repo à partir de son URL GitHub (1 requête, mise en cache pour la session). */
export function fetchRepoLanguages(githubUrl: string): Promise<LanguageBytes> {
  const m = githubUrl.match(/github\.com\/([^/]+)\/([^/?#]+)/i);
  if (!m) return Promise.reject(new GithubError("URL GitHub invalide."));
  const key = `${m[1]}/${m[2]}`.toLowerCase();
  let p = languagesCache.get(key);
  if (!p) {
    const cached = readCache<LanguageBytes>(`repo:${key}`);
    p = cached
      ? Promise.resolve(cached)
      : gh<LanguageBytes>(`${API}/repos/${m[1]}/${m[2]}/languages`).then((l) => {
          writeCache(`repo:${key}`, l);
          return l;
        });
    p.catch(() => languagesCache.delete(key)); // permet de réessayer après une erreur
    languagesCache.set(key, p);
  }
  return p;
}
