import { motion } from "framer-motion";
import { languageColor, formatPercent, type LanguageShare } from "@/lib/codedna/languages";

export function LanguageBar({ shares }: { shares: LanguageShare[] }) {
  return (
    <div className="flex h-3 w-full overflow-hidden rounded-full bg-muted">
      {shares.map((s) => (
        <motion.div
          key={s.name}
          title={`${s.name} ${formatPercent(s.percent)}`}
          style={{ background: languageColor(s.name) }}
          initial={{ width: 0 }}
          animate={{ width: `${s.percent}%` }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        />
      ))}
    </div>
  );
}
