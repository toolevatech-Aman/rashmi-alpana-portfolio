import { EXPERIENCE } from "@/constants/data";
import SectionLabel from "@/components/shared/SectionLabel";

export default function ExperienceSection() {
  return (
    <section id="experience" className="section-base" aria-labelledby="exp-heading">
      <div className="max-w-[1100px] mx-auto px-8">
        <SectionLabel>Work</SectionLabel>
        <h2
          id="exp-heading"
          className="fade-in font-serif text-[clamp(2rem,4vw,3.2rem)] font-normal leading-[1.15] tracking-[-0.02em] mb-12"
        >
          Where I&apos;ve <em className="italic text-[var(--accent)]">made impact</em>
        </h2>

        <div className="flex flex-col" role="list" aria-label="Work experience">
          {EXPERIENCE.map((job, i) => (
            <article
              key={job.company + job.period}
              role="listitem"
              className="fade-in group grid grid-cols-1 md:grid-cols-[200px_1fr] gap-3 md:gap-10 py-10 border-b border-[var(--border-col)]"
              style={{ transitionDelay: `${i * 0.08}s` }}
            >
              {/* Meta */}
              <div className="pt-0 md:pt-1">
                <p className="font-mono-dm text-[0.7rem] tracking-[0.1em] text-[var(--text-muted)] mb-2">
                  {job.period}
                </p>
                <p className="font-serif text-[1.1rem] italic text-[var(--text-primary)] transition-colors duration-200 group-hover:text-[var(--accent)] mb-1">
                  {job.company}
                </p>
                <p className="font-mono-dm text-[0.65rem] tracking-[0.08em] text-[var(--text-muted)]">
                  {job.location}
                </p>
              </div>

              {/* Body */}
              <div>
                <p className="text-[1rem] font-medium text-[var(--text-primary)] mb-5">
                  {job.role}
                </p>
                <ul className="flex flex-col gap-[0.6rem] list-none" aria-label={`${job.role} responsibilities`}>
                  {job.bullets.map((bullet, bi) => (
                    <li
                      key={bi}
                      className="text-[0.88rem] text-[var(--text-secondary)] leading-[1.65] pl-5 relative
                        before:content-['—'] before:absolute before:left-0 before:text-[var(--accent)] before:text-[0.75rem]"
                      dangerouslySetInnerHTML={{ __html: bullet.replace(/<strong>/g, '<strong class="text-[var(--text-primary)] font-medium">') }}
                    />
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
