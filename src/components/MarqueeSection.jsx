const items = [
  "Viral Reels",
  "Content Repurposing",
  "Fast Turnaround",
  "Creator Growth",
  "Premium Editing",
  "Retention Focused",
  "Hooks & Captions",
  "Short-Form Strategy",
];

export function MarqueeSection() {
  const doubled = [...items, ...items];

  return (
    <section
      id="marquee"
      className="relative border-y border-black/[0.06] bg-black/[0.02] py-5 dark:border-white/[0.06] dark:bg-white/[0.02]"
    >
      <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 bg-gradient-to-r from-surface-light to-transparent dark:from-surface-dark" />
      <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 bg-gradient-to-l from-surface-light to-transparent dark:from-surface-dark" />
      <div className="overflow-hidden">
        <div className="flex w-max animate-marquee gap-12 pr-12">
          {doubled.map((label, i) => (
            <span
              key={`${label}-${i}`}
              className="whitespace-nowrap font-sans text-sm font-semibold uppercase tracking-[0.22em] text-ink-light/55 dark:text-ink-dark/50"
            >
              {label}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
