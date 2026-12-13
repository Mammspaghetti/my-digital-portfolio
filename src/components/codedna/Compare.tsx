import type { Repo } from "@/lib/codedna/github";
import { formatBytes, summarize, type Summary } from "@/lib/codedna/summary";
import { formatPercent } from "@/lib/codedna/languages";
import { LanguageBar } from "./LanguageBar";

const A = "#b44cff"; // violet néon
const B = "#22d3ee"; // bleu néon

interface Side {
  name: string;
  repos: Repo[];
  visible: Repo[];
  hidden: ReadonlySet<string>;
  onToggle: (name: string) => void;
}

function glow(color: string) {
  return { borderColor: `${color}99`, boxShadow: `0 0 24px ${color}33, inset 0 0 24px ${color}0d` };
}

function Profile({ side, s, color }: { side: Side; s: Summary; color: string }) {
  const { name, repos, hidden, onToggle } = side;
  const own = repos.filter((r) => !r.fork);
  const rows: [string, React.ReactNode][] = [
    ["Projets", s.projects],
    ["Langages", s.languages],
    ["Langage principal", s.main],
    ["Stars", s.stars],
    ["Code", formatBytes(s.bytes)],
  ];
  return (
    <div className="rounded-xl border bg-card p-5" style={glow(color)}>
      <h3 className="font-mono text-xl font-bold" style={{ color, textShadow: `0 0 12px ${color}` }}>
        {name}
      </h3>
      <dl className="mt-4 space-y-2 text-sm">
        {rows.map(([k, v]) => (
          <div key={k} className="flex justify-between">
            <dt className="text-muted-foreground">{k}</dt>
            <dd className="font-semibold">{v}</dd>
          </div>
        ))}
      </dl>
      <div className="mt-4">
        <LanguageBar shares={s.shares} />
      </div>
      <details className="mt-4 text-xs">
        <summary className="cursor-pointer text-muted-foreground hover:text-foreground">
          Projets pris en compte ({s.projects}/{own.length})
        </summary>
        <div className="mt-2 flex max-h-32 flex-wrap gap-1.5 overflow-y-auto">
          {own.map((r) => {
            const off = hidden.has(r.name);
            return (
              <button
                key={r.name}
                onClick={() => onToggle(r.name)}
                aria-pressed={!off}
                title={off ? "Réintégrer" : "Masquer"}
                className={`rounded-full border px-2 py-0.5 font-mono transition ${off ? "border-border text-muted-foreground/60 line-through" : ""}`}
                style={off ? undefined : { borderColor: `${color}88`, color }}
              >
                {r.name}
              </button>
            );
          })}
        </div>
      </details>
    </div>
  );
}

/** Ligne de duel : valeurs de chaque côté, barre partagée proportionnelle, écart. */
function Duel({ label, a, b, format = String }: { label: string; a: number; b: number; format?: (n: number) => string }) {
  const total = a + b || 1;
  const diff = a - b;
  return (
    <div>
      <div className="flex items-baseline justify-between text-sm">
        <span className="font-mono font-semibold" style={{ color: A }}>{format(a)}</span>
        <span className="text-xs uppercase tracking-wider text-muted-foreground">{label}</span>
        <span className="font-mono font-semibold" style={{ color: B }}>{format(b)}</span>
      </div>
      <div className="mt-1.5 flex h-2.5 overflow-hidden rounded-full bg-muted">
        <div className="transition-all duration-700" style={{ width: `${(a / total) * 100}%`, background: A, boxShadow: `0 0 10px ${A}` }} />
        <div className="transition-all duration-700" style={{ width: `${(b / total) * 100}%`, background: B, boxShadow: `0 0 10px ${B}` }} />
      </div>
      <p className="mt-1 text-center text-xs" style={{ color: diff === 0 ? "#71717a" : diff > 0 ? A : B }}>
        {diff === 0 ? "égalité" : `+${format(Math.abs(diff))} ${diff > 0 ? "à gauche" : "à droite"}`}
      </p>
    </div>
  );
}

function LanguageDiff({ a, b }: { a: Summary; b: Summary }) {
  const pa = new Map(a.shares.map((s) => [s.name, s.percent]));
  const pb = new Map(b.shares.map((s) => [s.name, s.percent]));
  const names = [...new Set([...pa.keys(), ...pb.keys()])].sort(
    (x, y) => Math.max(pb.get(y) ?? 0, pa.get(y) ?? 0) - Math.max(pb.get(x) ?? 0, pa.get(x) ?? 0),
  );
  return (
    <div className="space-y-3">
      {names.map((n) => {
        const x = pa.get(n) ?? 0;
        const y = pb.get(n) ?? 0;
        const d = x - y;
        return (
          <div key={n} className="grid grid-cols-[3rem_1fr_7rem_1fr_3rem] items-center gap-2 text-xs">
            <span className="text-right font-mono" style={{ color: A }}>{x ? formatPercent(x) : "–"}</span>
            <div className="flex h-2 justify-end rounded-l-full bg-muted">
              <div className="rounded-l-full transition-all duration-700" style={{ width: `${x}%`, background: A, boxShadow: `0 0 8px ${A}` }} />
            </div>
            <span className="text-center">
              {n}
              <span className="block text-[10px]" style={{ color: d === 0 ? "#71717a" : d > 0 ? A : B }}>
                {d === 0 ? "=" : `${d > 0 ? "◀" : "▶"} ${Math.abs(d).toFixed(1)} pts`}
              </span>
            </span>
            <div className="flex h-2 rounded-r-full bg-muted">
              <div className="rounded-r-full transition-all duration-700" style={{ width: `${y}%`, background: B, boxShadow: `0 0 8px ${B}` }} />
            </div>
            <span className="font-mono" style={{ color: B }}>{y ? formatPercent(y) : "–"}</span>
          </div>
        );
      })}
    </div>
  );
}

export function Compare({ a, b }: { a: Side; b: Side }) {
  const sa = summarize(a.visible);
  const sb = summarize(b.visible);
  return (
    <section className="w-full animate-[fadeIn_0.5s_ease-out] space-y-6">
      <div className="grid gap-4 md:grid-cols-2">
        <Profile side={a} s={sa} color={A} />
        <Profile side={b} s={sb} color={B} />
      </div>

      <div className="rounded-xl border border-border bg-card p-6">
        <h2 className="mb-5 text-center text-sm font-medium text-muted-foreground">Différence</h2>
        <div className="mx-auto max-w-2xl space-y-5">
          <Duel label="Projets" a={sa.projects} b={sb.projects} />
          <Duel label="Langages" a={sa.languages} b={sb.languages} />
          <Duel label="Stars" a={sa.stars} b={sb.stars} />
          <Duel label="Volume de code" a={sa.bytes} b={sb.bytes} format={formatBytes} />
        </div>
        <h3 className="mb-4 mt-8 text-center text-xs uppercase tracking-wider text-muted-foreground">Langage par langage</h3>
        <LanguageDiff a={sa} b={sb} />
      </div>
    </section>
  );
}
