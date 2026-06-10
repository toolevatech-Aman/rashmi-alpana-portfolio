import { SKILLS } from "@/constants/data";
import SectionLabel from "@/components/shared/SectionLabel";

export default function SkillsSection() {
  return (
    <section id="skills" className="section-base" aria-labelledby="skills-heading">
      <div className="max-w-[1100px] mx-auto px-8">
        <SectionLabel>Expertise</SectionLabel>
        <h2
          id="skills-heading"
          className="fade-in font-serif text-[clamp(2rem,4vw,3.2rem)] font-normal leading-[1.15] tracking-[-0.02em] mb-12"
        >
          What I <em className="italic text-[var(--accent)]">specialise in</em>
        </h2>

        <div
          className="fade-in grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-px bg-[var(--border-col)] border border-[var(--border-col)]"
          role="list"
          aria-label="Skills"
        >
          {SKILLS.map((card) => (
            <div
              key={card.title}
              role="listitem"
              className="bg-[var(--surface)] p-8 transition-colors duration-200 hover:bg-[var(--surface-2)]"
            >
              <p className="font-mono-dm text-[0.65rem] tracking-[0.18em] uppercase text-[var(--accent)] mb-4">
                {card.label}
              </p>
              <h3 className="font-serif text-[1.15rem] font-normal mb-5 text-[var(--text-primary)]">
                {card.title}
              </h3>
              <ul className="flex flex-wrap gap-2 list-none" aria-label={`${card.title} skills`}>
                {card.tags.map((tag) => (
                  <li
                    key={tag}
                    className="font-mono-dm text-[0.65rem] tracking-[0.08em] py-[0.3rem] px-[0.7rem] border border-[var(--border-col)] text-[var(--text-secondary)] bg-[var(--bg)]"
                  >
                    {tag}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
