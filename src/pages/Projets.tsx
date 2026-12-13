import { motion } from "framer-motion";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import ProjectCard from "@/components/ProjectCard";
import { engineeringProjects, personalProjects, type Project } from "@/data/projects";

export default function Projets() {
  const { t } = useTranslation();
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  return (
    <div className="min-h-screen bg-grid pt-20">
      <div className="container mx-auto max-w-1xl px-3 py-12">

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-12"
        >
          <p className="font-mono text-sm text-primary text-glow">
            &gt; {t("projects.command")}
          </p>

          <h1 className="mt-2 font-display text-3xl font-bold">
            {t("projects.title")}
          </h1>

          <p className="mt-3 max-w-lg text-muted-foreground">
            {t("projects.description")}
          </p>
        </motion.div>

        {/* INGÉNIERIE LOGICIELLE & ARCHITECTURE (mis en avant) */}
        <section className="mb-14">
          <h2 className="mb-1 font-display text-xl font-bold">
            <span className="text-primary">&gt;</span> {t("projects.engineeringTitle")}
          </h2>
          <p className="mb-6 max-w-2xl text-sm text-muted-foreground">
            {t("projects.engineeringDescription")}
          </p>
          <div className="grid gap-6 sm:grid-cols-3 lg:grid-cols-4">
            {engineeringProjects.map((project, i) => (
              <ProjectCard key={project.title} project={project} index={i} featured onInfo={setSelectedProject} />
            ))}
          </div>
        </section>

        {/* AUTRES MINI-PROJETS */}
        <section>
          <h2 className="mb-1 font-display text-xl font-bold">
            <span className="text-primary">&gt;</span> {t("projects.sideTitle")}
          </h2>
          <p className="mb-6 max-w-2xl text-sm text-muted-foreground">
            {t("projects.sideDescription")}
          </p>
          <div className="grid gap-6 sm:grid-cols-3 lg:grid-cols-4">
            {personalProjects.map((project, i) => (
              <ProjectCard key={project.title} project={project} index={i} onInfo={setSelectedProject} />
            ))}
          </div>
        </section>

        {/* POPUP INFO */}
        {selectedProject && (
          <div className="fixed inset-0 flex items-center justify-center bg-black/60 z-50">
            <div className="bg-card p-6 rounded-lg max-w-md relative">
              <button
                className="absolute top-2 right-2"
                aria-label={t("projects.close")}
                onClick={() => setSelectedProject(null)}
              >
                ✕
              </button>
              <h3 className="text-lg font-bold mb-2">
                {selectedProject.title}
              </h3>
              <p className="text-sm mb-2">
                {selectedProject.description}
              </p>
              <p className="text-xs mb-3">
                {t("projects.tags")}: {selectedProject.tags.join(", ")}
              </p>
              {selectedProject.info && (
                <div
                  className="text-xs"
                  dangerouslySetInnerHTML={{
                    __html: selectedProject.info,
                  }}
                />
              )}
            </div>
          </div>
        )}

      </div>
    </div>
  );
}