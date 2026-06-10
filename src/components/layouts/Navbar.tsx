"use client";
import { useNavScroll } from "@/hooks/useNavScroll";
import { NAV_LINKS } from "@/constants/data";
import { cn } from "@/lib/utils";
import { useState } from "react";

export default function Navbar() {
  const scrolled = useNavScroll();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <nav
      aria-label="Main navigation"
      className={cn(
        "fixed top-0 left-0 right-0 z-[100] py-[1.4rem] border-b border-transparent transition-all duration-300",
        scrolled && "bg-[rgba(13,14,17,0.9)] backdrop-blur-[12px] border-[var(--border-col)]"
      )}
    >
      <div className="max-w-[1100px] mx-auto px-8">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <a
            href="#home"
            className="font-serif italic text-[1.3rem] text-[var(--accent)] tracking-[-0.02em] focus-visible:outline-[var(--accent)]"
            aria-label="Rashmi Alpana — Home"
          >
            Rashmi Alpana
          </a>

          {/* Desktop nav */}
          <ul className="hidden md:flex gap-10 list-none" role="list">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="font-mono-dm text-[0.72rem] tracking-[0.12em] uppercase text-[var(--text-secondary)] no-underline transition-colors duration-200 hover:text-[var(--accent)] focus-visible:text-[var(--accent)]"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>

          {/* Mobile hamburger */}
          <button
            className="md:hidden flex flex-col gap-[5px] p-2 text-[var(--text-secondary)] hover:text-[var(--accent)] transition-colors"
            onClick={() => setMobileOpen((v) => !v)}
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav"
          >
            <span className={cn("block w-5 h-px bg-current transition-all duration-300", mobileOpen && "rotate-45 translate-y-[6px]")} />
            <span className={cn("block w-5 h-px bg-current transition-all duration-300", mobileOpen && "opacity-0")} />
            <span className={cn("block w-5 h-px bg-current transition-all duration-300", mobileOpen && "-rotate-45 -translate-y-[6px]")} />
          </button>
        </div>

        {/* Mobile menu */}
        <div
          id="mobile-nav"
          role="navigation"
          aria-label="Mobile navigation"
          className={cn(
            "md:hidden overflow-hidden transition-all duration-300",
            mobileOpen ? "max-h-64 pt-4 pb-2" : "max-h-0"
          )}
        >
          <ul className="flex flex-col gap-4 list-none" role="list">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="font-mono-dm text-[0.72rem] tracking-[0.12em] uppercase text-[var(--text-secondary)] no-underline transition-colors duration-200 hover:text-[var(--accent)] block py-1"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </nav>
  );
}
