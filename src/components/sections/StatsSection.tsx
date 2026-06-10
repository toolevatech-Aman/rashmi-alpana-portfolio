import { STATS } from "@/constants/data";

export default function StatsSection() {
  return (
    <section aria-label="Key statistics" style={{ borderTop: "none", padding: "0 0 5rem 0" }}>
      <div className="max-w-[1100px] mx-auto px-8">
        <div
          className="fade-in grid grid-cols-2 md:grid-cols-4 gap-px bg-[var(--border-col)] border border-[var(--border-col)]"
          role="list"
          aria-label="Career statistics"
        >
          {STATS.map((stat) => (
            <div
              key={stat.label}
              role="listitem"
              className="bg-[var(--surface)] px-6 py-8 text-center"
            >
              <span
                className="font-serif text-[2.4rem] font-bold text-[var(--accent)] block"
                aria-label={`${stat.num} ${stat.label}`}
              >
                {stat.num}
              </span>
              <span className="font-mono-dm text-[0.65rem] tracking-[0.15em] uppercase text-[var(--text-muted)] mt-1 block">
                {stat.label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
