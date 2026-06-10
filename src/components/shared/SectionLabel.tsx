interface SectionLabelProps {
  children: React.ReactNode;
  className?: string;
}

export default function SectionLabel({ children, className = "" }: SectionLabelProps) {
  return (
    <p
      className={`fade-in font-mono-dm text-[0.7rem] tracking-[0.22em] uppercase text-[var(--accent)] mb-4 flex items-center gap-3
        before:content-[''] before:inline-block before:w-6 before:h-px before:bg-[var(--accent)] ${className}`}
    >
      {children}
    </p>
  );
}
