import { useState } from "react";

const ACCENT = {
  violet: "focus:border-[#b44cff]/70 focus:ring-[#b44cff]/20 bg-[#b44cff] hover:bg-[#c26cff] shadow-[0_0_16px_#b44cff66]",
  cyan: "focus:border-[#22d3ee]/70 focus:ring-[#22d3ee]/20 bg-[#22d3ee] hover:bg-[#67e8f9] shadow-[0_0_16px_#22d3ee66] !text-black",
};

export function SearchForm({
  onSearch,
  loading,
  initialValue = "",
  placeholder = "Pseudo GitHub (ex : torvalds)",
  submitLabel = "Analyser",
  accent = "violet",
}: {
  onSearch: (u: string) => void;
  loading: boolean;
  initialValue?: string;
  placeholder?: string;
  submitLabel?: string;
  accent?: keyof typeof ACCENT;
}) {
  const [value, setValue] = useState(initialValue);
  const [inputCls, btnCls] = [
    ACCENT[accent].split(" ").filter((c) => c.startsWith("focus:")).join(" "),
    ACCENT[accent].split(" ").filter((c) => !c.startsWith("focus:")).join(" "),
  ];
  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        const v = value.trim();
        if (v) onSearch(v);
      }}
      className="flex w-full max-w-md gap-2"
    >
      <input
        value={value}
        onChange={(e) => setValue(e.target.value)}
        placeholder={placeholder}
        aria-label={placeholder}
        className={`flex-1 rounded-lg border border-border bg-muted px-4 py-2.5 font-mono text-sm outline-none transition focus:ring-2 ${inputCls}`}
      />
      <button
        disabled={loading || !value.trim()}
        className={`rounded-lg px-5 py-2.5 text-sm font-medium text-white transition disabled:opacity-40 ${btnCls}`}
      >
        {loading ? "Analyse…" : submitLabel}
      </button>
    </form>
  );
}
