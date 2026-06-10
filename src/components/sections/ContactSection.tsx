import { CERTS } from "@/constants/data";
import SectionLabel from "@/components/shared/SectionLabel";

export default function ContactSection() {
  return (
    <section id="contact" className="section-base" aria-labelledby="contact-heading">
      <div className="max-w-[1100px] mx-auto px-8">
        <SectionLabel>Contact</SectionLabel>

        <div className="fade-in grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-20 items-center">
          {/* Left */}
          <div>
            <h2
              id="contact-heading"
              className="font-serif text-[clamp(1.6rem,3vw,2.4rem)] leading-[1.3] mb-8"
            >
              Let&apos;s build something that{" "}
              <em className="italic text-[var(--accent)]">ranks and converts.</em>
            </h2>
            <p className="text-[0.9rem] text-[var(--text-muted)] mb-8">
              Open to full-time SEO leadership roles, consulting engagements and project-based
              collaborations — especially in e-commerce, travel, B2B or SaaS.
            </p>

            <address className="not-italic flex flex-col gap-4" aria-label="Contact information">
              {[
                {
                  href: "mailto:alpana.rashmi43@gmail.com",
                  icon: "✉",
                  label: "alpana.rashmi43@gmail.com",
                  ariaLabel: "Email Rashmi",
                },
                {
                  href: "tel:+917903829867",
                  icon: "✆",
                  label: "+91 79038 29867",
                  ariaLabel: "Call Rashmi",
                },
                {
                  href: "https://www.linkedin.com/in/rashmi-alpana101",
                  icon: "in",
                  label: "linkedin.com/in/rashmi-alpana101",
                  ariaLabel: "Rashmi's LinkedIn profile",
                  external: true,
                },
              ].map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  aria-label={link.ariaLabel}
                  {...(link.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                  className="flex items-center gap-4 no-underline text-[var(--text-secondary)] text-[0.9rem] transition-colors duration-200 hover:text-[var(--text-primary)] group"
                >
                  <div className="w-9 h-9 border border-[var(--border-col)] flex items-center justify-center flex-shrink-0 text-base transition-all duration-200 group-hover:border-[var(--accent)] group-hover:bg-[rgba(168,85,247,0.08)]">
                    {link.icon}
                  </div>
                  {link.label}
                </a>
              ))}
            </address>
          </div>

          {/* Right — Credentials */}
          <div
            className="bg-[var(--surface)] border border-[var(--border-col)] p-10"
            aria-labelledby="creds-label"
          >
            <p
              id="creds-label"
              className="font-mono-dm text-[0.65rem] tracking-[0.18em] uppercase text-[var(--accent)] mb-6"
            >
              Credentials &amp; Education
            </p>

            <ul className="flex flex-col list-none" aria-label="Credentials">
              {CERTS.map((cert, i) => (
                <li
                  key={cert.name}
                  className={`flex items-start gap-4 py-4 ${i < CERTS.length - 1 ? "border-b border-[var(--border-col)]" : ""}`}
                >
                  <div
                    className="w-[6px] h-[6px] bg-[var(--accent)] rounded-full flex-shrink-0 mt-2"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="text-[0.88rem] text-[var(--text-primary)] font-medium">{cert.name}</p>
                    <p className="font-mono-dm text-[0.65rem] text-[var(--text-muted)] tracking-[0.08em] mt-[0.2rem]">
                      {cert.sub}
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
