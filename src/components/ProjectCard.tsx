import { motion } from "framer-motion";
import { Download, Github, Globe, Info } from "lucide-react";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { Button } from "@/components/ui/button";
import { ProjectDna } from "@/components/codedna/ProjectDna";
import type { Project, ProjectColor } from "@/data/projects";

const colorClasses: Record<ProjectColor, string> = {
  "terminal-green": "border-terminal-green/30 hover:border-terminal-green/60",
  "terminal-yellow": "border-terminal-yellow/30 hover:border-terminal-yellow/60",
  "terminal-blue": "border-terminal-blue/30 hover:border-terminal-blue/60",
  "terminal-pink": "border-terminal-pink/30 hover:border-terminal-pink/60",
};

const dotColorClasses: Record<ProjectColor, string> = {
  "terminal-green": "bg-terminal-green",
  "terminal-yellow": "bg-terminal-yellow",
  "terminal-blue": "bg-terminal-blue",
  "terminal-pink": "bg-terminal-pink",
};

interface ProjectCardProps {
  project: Project;
  index?: number;
  featured?: boolean;
  onInfo?: (project: Project) => void;
}

export default function ProjectCard({ project, index = 0, featured = false, onInfo }: ProjectCardProps) {
  const { t } = useTranslation();

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.08 }}
      className={`flex flex-col rounded-lg border bg-card p-5 ${colorClasses[project.color]} ${
        featured ? "sm:col-span-3 lg:col-span-2" : ""
      }`}
    >
      <div className="mb-3 flex items-center gap-2">
        <span className={`h-2 w-2 shrink-0 rounded-full ${dotColorClasses[project.color]}`} />
        <h3 className="font-mono text-sm font-semibold">{project.title}</h3>
        {project.status && (
          <span className="ml-auto shrink-0 rounded border px-1.5 py-0.5 text-[10px] text-muted-foreground">
            {t(`projects.status.${project.status}`)}
          </span>
        )}
      </div>

      <p className="mb-4 text-sm text-muted-foreground">{project.description}</p>

      {project.highlights?.length > 0 && (
        <ul className="mb-4 list-disc space-y-1 pl-4 text-sm text-muted-foreground">
          {project.highlights.map((h) => (
            <li key={h}>{h}</li>
          ))}
        </ul>
      )}

      <div className="mb-4 flex flex-wrap gap-1.5">
        {project.tags.map((tag) => (
          <span key={tag} className="rounded border px-1.5 py-0.5 text-[10px]">
            {tag}
          </span>
        ))}
      </div>

      {/* Boutons : toujours en bas */}
      <div className="mt-auto flex flex-wrap gap-2">
        {project.linkUrl && (
          <Button size="sm" variant="outline" asChild>
            {project.linkUrl.startsWith("http") ? (
              <a href={project.linkUrl} target="_blank" rel="noreferrer" className="flex items-center gap-1">
                <Globe className="h-3 w-3" />
                {t("projects.link")}
              </a>
            ) : (
              <Link to={project.linkUrl} className="flex items-center gap-1">
                <Globe className="h-3 w-3" />
                {t("projects.link")}
              </Link>
            )}
          </Button>
        )}
        {project.downloadUrl && (
          <Button size="sm" variant="outline" asChild>
            <a href={project.downloadUrl} download className="flex items-center gap-1">
              <Download className="h-3 w-3" />
              {t("projects.download")}
            </a>
          </Button>
        )}
        {project.githubUrl && (
          <Button size="sm" variant="outline" asChild>
            <a href={project.githubUrl} target="_blank" rel="noreferrer" className="flex items-center gap-1">
              <Github className="h-3 w-3" />
              {t("projects.code")}
            </a>
          </Button>
        )}
        {project.info && onInfo && (
          <Button size="sm" variant="outline" onClick={() => onInfo(project)} className="flex items-center gap-1">
            <Info className="h-4 w-4" />
            {t("projects.info")}
          </Button>
        )}
      </div>

      {/* Panneau CodeDNA : résumé des langages, détails en pop-up */}
      {project.githubUrl && <ProjectDna title={project.title} githubUrl={project.githubUrl} />}
    </motion.div>
  );
}
