import { languageColor, levelFor, formatPercent, type LanguageShare, type Level } from "@/lib/codedna/languages";

const LEVEL_STYLE: Record<Level, string> = {
  Dominant: "bg-terminal-green/15 text-terminal-green",
  Intermédiaire: "bg-terminal-yellow/15 text-terminal-yellow",
  Faible: "bg-muted text-muted-foreground",
};

export function LanguageList({ shares }: { shares: LanguageShare[] }) {
  return (
    <ul className="divide-y divide-border">
      {shares.map((s) => {
        const level = levelFor(s.percent);
        return (
          <li key={s.name} className="flex items-center gap-3 py-2 text-sm">
            <span className="size-3 rounded-full" style={{ background: languageColor(s.name) }} />
            <span className="flex-1">{s.name}</span>
            <span className="font-mono text-muted-foreground">{formatPercent(s.percent)}</span>
            <span className={`w-28 rounded-full px-2 py-0.5 text-center text-xs ${LEVEL_STYLE[level]}`}>
              {level}
            </span>
          </li>
        );
      })}
    </ul>
  );
}
