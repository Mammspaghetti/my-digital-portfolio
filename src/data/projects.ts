// Chargement des projets : un fichier JSON par projet dans chaque dossier.
export type ProjectColor = "terminal-green" | "terminal-yellow" | "terminal-blue" | "terminal-pink";
export type ProjectStatus = "in-progress" | "planned" | "done";

export interface Project {
  title: string;
  description: string;
  tags: string[];
  color: ProjectColor;
  highlights?: string[];
  linkUrl?: string;
  downloadUrl?: string;
  githubUrl?: string;
  info?: string;
  status?: ProjectStatus;
  order?: number;
}

const load = (modules: Record<string, Project>): Project[] =>
  Object.values(modules).sort((a, b) => (a.order ?? 99) - (b.order ?? 99) || a.title.localeCompare(b.title));

// Projets ingénieur (vitrine pour les recruteurs)
export const engineeringProjects = load(
  import.meta.glob<Project>("./engineeringProjects/*.json", { eager: true, import: "default" })
);

// Projets personnels / mini-projets
export const personalProjects = load(
  import.meta.glob<Project>("./personnalProjects/*.json", { eager: true, import: "default" })
);
