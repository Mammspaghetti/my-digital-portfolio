import { motion } from "framer-motion";
import { CodeDna } from "@/components/codedna/CodeDna";

export default function CodeDnaPage() {
  return (
    <div className="min-h-screen bg-grid pt-20">
      <div className="container mx-auto max-w-5xl px-3 py-12">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="mb-10">
          <p className="font-mono text-sm text-primary text-glow">&gt; codedna --analyze</p>
          <h1 className="mt-2 font-display text-3xl font-bold">CodeDNA</h1>
          <p className="mt-3 max-w-xl text-muted-foreground">
            L&apos;ADN de votre code : analysez les langages de vos repositories GitHub, projet par projet, ou
            comparez deux profils.
          </p>
        </motion.div>
        <CodeDna />
      </div>
    </div>
  );
}
