export default function Footer() {
  return (
    <footer className="border-t border-[var(--border-col)] py-10" role="contentinfo">
      <div className="max-w-[1100px] mx-auto px-8">
        <div className="flex items-center justify-between">
          <p className="font-mono-dm text-[0.68rem] tracking-[0.1em] text-[var(--text-muted)]">
            © 2025 Rashmi Alpana · All rights reserved
          </p>
          <span
            className="font-serif italic text-[var(--accent)] text-[1.1rem]"
            aria-hidden="true"
          >
            RA
          </span>
        </div>
      </div>
    </footer>
  );
}
