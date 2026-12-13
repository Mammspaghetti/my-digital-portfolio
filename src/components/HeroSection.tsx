import { motion } from "framer-motion";
import { ArrowRight, Github, Linkedin, Mail } from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { useTranslation } from "react-i18next";

export function HeroSection() {
  const { t } = useTranslation();

  const codeLines = [
      { prefix: "const", keyword: " engineer", op: " = {" },
      { prefix: "  name:", value: ' "Guillaume PITIS",' },
      { prefix: "  role:", value: ' "Software Engineer",' },
      { prefix: "  experience:", value: ' "5+ years",' },
      { prefix: "  focus:", value: ' "Software Design & Engineering",' },
      { prefix: "  frontend:", value: ' ["Angular", "React", "TypeScript"],' },
      { prefix: "  backend:", value: ' ["PHP", "Laravel", "Java"],' },
      { prefix: "  architecture:", value: ' ["REST APIs", "System Design"],' },
      { prefix: "  practices:", value: ' ["Clean Code", "Problem Solving", "Code Quality"],' },
      { prefix: "  mindset:", value: ' "Think. Design. Build. Improve.",' },
      { prefix: "  mission:", value: ' "Turning ideas into reliable software."' },
      { prefix: "}", op: ";" },
  ];
    
  return (
    <section className="relative flex min-h-screen items-center justify-center overflow-hidden bg-grid">
      {/* Gradient orbs */}
      <div className="pointer-events-none absolute -left-32 -top-32 h-96 w-96 rounded-full bg-primary/10 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-32 -right-32 h-96 w-96 rounded-full bg-accent/10 blur-3xl" />

      <div className="container relative z-10 mx-auto px-6 pt-14">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          {/* Left */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7 }}
            className="space-y-6"
          >
            <p className="font-mono text-sm text-primary text-glow">
              &gt; {t("hero.welcome")}
            </p>
            <h1 className="font-display font-bold leading-tight text-foreground sm:text-5xl lg:text-6xl flex flex-col gap-4">
              <span>{t("hero.title1")}</span>
              <span className="text-primary text-glow">{t("hero.title2")}</span>
              <span>{t("hero.title3")}</span>
            </h1>
            <p className="max-w-md text-lg text-muted-foreground">
              {t("hero.description")}
            </p>

            <div className="flex flex-wrap gap-3">
              <Button asChild className="gap-2 border-glow">
                <Link to="/cv">{t("hero.cvButton")} <ArrowRight className="h-4 w-4" /></Link>
              </Button>
              <Button variant="outline" asChild className="gap-2">
                <Link to="/projets">{t("hero.projectsButton")}</Link>
              </Button>
            </div>

            <div className="flex gap-4 pt-2">
              {[
                { icon: Github, href: "https://github.com/Mammspaghetti/my-digital-portfolio", label: "GitHub" },
                { icon: Linkedin, href: "https://www.linkedin.com/in/guillaume-pitis-a49692188/", label: "LinkedIn" },
                { icon: Mail, href: "mailto:gpitis@hotmail.fr", label: "Email" },
              ].map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.label}
                  className="rounded-md border border-border p-2 text-muted-foreground transition-colors hover:border-primary/50 hover:text-primary"
                >
                  <social.icon className="h-5 w-5" />
                </a>
              ))}
            </div>
          </motion.div>

          {/* Right — Code block */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="w-full"
          >
            <div className="rounded-lg border border-border bg-card p-4 font-mono text-xs shadow-2xl sm:p-6 sm:text-sm">

              {/* Window dots */}
              <div className="mb-4 flex gap-2">
                <span className="h-3 w-3 rounded-full bg-destructive/70" />
                <span className="h-3 w-3 rounded-full bg-terminal-yellow/70" />
                <span className="h-3 w-3 rounded-full bg-terminal-green/70" />
              </div>

              {/* CODE — scroll horizontal sur petits écrans plutôt que de casser la mise en page */}
              <div className="space-y-1 overflow-x-auto">
                {codeLines.map((line, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.3, delay: 0.5 + i * 0.1 }}
                    className="flex whitespace-nowrap"
                  >
                    <span className="mr-4 select-none text-muted-foreground/50">
                      {String(i + 1).padStart(2, "0")}
                    </span>

                    <span>
                      <span className="text-terminal-pink">{line.prefix}</span>
                      {line.keyword && (
                        <span className="text-terminal-blue">{line.keyword}</span>
                      )}
                      {line.value && (
                        <span className="text-terminal-green">{line.value}</span>
                      )}
                      {line.op && (
                        <span className="text-foreground">{line.op}</span>
                      )}
                    </span>
                  </motion.div>
                ))}
              </div>

              {/* 🔥 SEPARATOR */}
              <div className="my-6 flex items-center gap-3">
                <div className="h-px flex-1 bg-border" />
                <span className="text-[10px] text-muted-foreground tracking-widest">
                  LAUNCH SYSTEM
                </span>
                <div className="h-px flex-1 bg-border" />
              </div>

              {/* 🚀 CTA ALIGNÉ */}
              <Button
                asChild
                className="w-full relative overflow-hidden bg-gradient-to-r from-primary to-accent text-black px-4 py-5 text-sm shadow-lg shadow-primary/30 hover:scale-105 transition-transform group sm:px-6 sm:text-base"
              >
                <Link to="/projets" className="flex items-center justify-center gap-2">
                  
                  {/* Rocket animation */}
                  <span className="relative flex items-center gap-2 group-hover:animate-bounce">
                    🚀 {t("hero.launch project")}
                  </span>

                  <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-2" />

                  {/* glow */}
                  <span className="absolute inset-0 opacity-0 group-hover:opacity-20 bg-white transition-opacity" />
                </Link>
              </Button>

            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
