export default function HeroSection() {
  return (
    <header
      id="home"
      className="relative min-h-screen flex items-center pt-20 overflow-hidden"
      aria-label="Hero"
    >
      {/* Grid background */}
      <div
        aria-hidden="true"
        className="absolute inset-0"
        style={{
          backgroundImage:
            "linear-gradient(var(--border-col) 1px, transparent 1px), linear-gradient(90deg, var(--border-col) 1px, transparent 1px)",
          backgroundSize: "60px 60px",
          opacity: 0.3,
          maskImage: "radial-gradient(ellipse 80% 80% at 50% 50%, black 40%, transparent 100%)",
          WebkitMaskImage: "radial-gradient(ellipse 80% 80% at 50% 50%, black 40%, transparent 100%)",
        }}
      />

      <div className="max-w-[1100px] mx-auto px-8 relative z-[2] w-full">
        <div className="relative">
          {/* Eyebrow */}
          <p
            className="fade-in font-mono-dm text-[0.72rem] tracking-[0.2em] uppercase text-[var(--accent)] mb-6 flex items-center gap-3
              before:content-[''] before:inline-block before:w-8 before:h-px before:bg-[var(--accent)]"
          >
            SEO Manager · Digital Strategist
          </p>

          {/* Name */}
          <h1
            className="fade-in font-serif font-normal leading-[1.0] tracking-[-0.03em] text-[var(--text-primary)] mb-1"
            style={{ fontSize: "clamp(3.5rem, 8vw, 7.5rem)", transitionDelay: "0.1s" }}
          >
            Rashmi<br />
            <em className="italic text-[var(--accent)]">Alpana</em>
          </h1>

          {/* Title */}
          <p
            className="fade-in font-mono-dm tracking-[0.15em] uppercase text-[var(--text-secondary)] mt-5 mb-10"
            style={{ fontSize: "clamp(0.8rem, 1.5vw, 1rem)", transitionDelay: "0.2s" }}
          >
            AI-Powered SEO · Programmatic Growth · GEO Strategy
          </p>

          {/* Description */}
          <p
            className="fade-in max-w-[560px] text-[1.05rem] text-[var(--text-secondary)] leading-[1.8] mb-12"
            style={{ transitionDelay: "0.3s" }}
          >
            6+ years driving organic growth at scale — from industrial B2B platforms to global bike brands.
            I build SEO systems that compound: programmatic pages, AI content workflows, and search architectures
            that outrank and out-convert.
          </p>

          {/* CTA */}
          <div
            className="fade-in flex flex-wrap gap-5 items-center"
            style={{ transitionDelay: "0.4s" }}
          >
            <a
              href="#experience"
              className="inline-flex items-center gap-2 px-8 py-[0.85rem] bg-[var(--accent)] text-[var(--bg)] font-mono-dm text-[0.78rem] tracking-[0.1em] uppercase no-underline border-none cursor-pointer transition-all duration-200 hover:bg-[var(--accent-dim)] hover:-translate-y-0.5 focus-visible:ring-2 focus-visible:ring-[var(--accent)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--bg)]"
            >
              View My Work →
            </a>
            <a
              href="mailto:alpana.rashmi43@gmail.com"
              className="inline-flex items-center gap-2 px-8 py-[0.85rem] bg-transparent text-[var(--text-secondary)] font-mono-dm text-[0.78rem] tracking-[0.1em] uppercase no-underline border border-[var(--border-col)] cursor-pointer transition-all duration-200 hover:text-[var(--text-primary)] hover:border-[var(--text-secondary)] hover:-translate-y-0.5 focus-visible:ring-2 focus-visible:ring-[var(--accent)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--bg)]"
            >
              Get in Touch
            </a>
          </div>
        </div>

        {/* Decorative SVG ring — hidden on mobile */}
        <svg
          aria-hidden="true"
          className="hidden lg:block absolute right-[-60px] top-1/2 -translate-y-1/2 w-[420px] h-[420px] pointer-events-none"
          viewBox="0 0 420 420"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <circle cx="210" cy="210" r="200" stroke="#23262F" strokeWidth="1" strokeDasharray="6 8" />
          <circle cx="210" cy="210" r="155" stroke="#23262F" strokeWidth="1" />
          <circle cx="210" cy="210" r="108" fill="#14161C" stroke="#A855F7" strokeWidth="2" strokeDasharray="8 10" />
          <text x="210" y="248" fontFamily="Georgia, serif" fontStyle="italic" fontSize="130" fill="#A855F7" textAnchor="middle" opacity="0.9">R</text>
          <circle cx="210" cy="10" r="4" fill="#A855F7" />
          <circle cx="210" cy="410" r="4" fill="#A855F7" />
          <circle cx="10" cy="210" r="3" fill="#23262F" stroke="#A855F7" strokeWidth="1" />
          <circle cx="410" cy="210" r="3" fill="#23262F" stroke="#A855F7" strokeWidth="1" />
        </svg>
      </div>
    </header>
  );
}
