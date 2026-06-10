import { TOOLS } from "@/constants/data";

export default function ToolsMarquee() {
  const doubled = [...TOOLS, ...TOOLS];

  return (
    <section
      aria-label="Tools I work with"
      style={{ borderTop: "1px solid var(--border-col)", padding: "4rem 0" }}
    >
      <div className="max-w-[1100px] mx-auto px-8">
        <p
          className="fade-in font-mono-dm text-[0.7rem] tracking-[0.22em] uppercase text-[var(--accent)] mb-8 flex items-center gap-3
            before:content-[''] before:inline-block before:w-6 before:h-px before:bg-[var(--accent)]"
        >
          Tools I Work With
        </p>
      </div>

      {/* Marquee */}
      <div
        className="overflow-hidden relative border-t border-b border-[var(--border-col)] py-6"
        aria-hidden="true"
        style={{
          maskImage: "linear-gradient(to right, transparent, black 80px, black calc(100% - 80px), transparent)",
          WebkitMaskImage: "linear-gradient(to right, transparent, black 80px, black calc(100% - 80px), transparent)",
        }}
      >
        <div className="animate-marquee flex gap-10 w-max">
          {doubled.map((tool, i) => (
            <span
              key={`${tool}-${i}`}
              className="font-mono-dm text-[0.72rem] tracking-[0.12em] uppercase text-[var(--text-muted)] py-[0.4rem] px-[1.1rem] border border-[var(--border-col)] whitespace-nowrap transition-colors duration-200 hover:text-[var(--accent)] hover:border-[var(--accent)] cursor-default"
            >
              {tool}
            </span>
          ))}
        </div>
      </div>

      {/* Accessible list for screen readers */}
      <ul className="sr-only" aria-label="Tools list">
        {TOOLS.map((t) => <li key={t}>{t}</li>)}
      </ul>
    </section>
  );
}
