import { Reveal, Stagger, StaggerItem } from "./motion/Reveal";

const steps = [
  {
    n: "01",
    title: "Send footage",
    body: "Drop your raw files, references, and the vibe you want. We align on goals before a single cut.",
  },
  {
    n: "02",
    title: "We edit & optimize",
    body: "Hooks, pacing, captions, and sound design — native short-form, not a chopped long-form crop.",
  },
  {
    n: "03",
    title: "Revisions & feedback",
    body: "Two tight revision rounds. Clear notes, fast turnarounds, zero telephone game.",
  },
  {
    n: "04",
    title: "Publish & grow",
    body: "You post with confidence. We stay obsessed with what holds attention past the three-second mark.",
  },
];

export function Process() {
  return (
    <section id="process" className="relative scroll-mt-28 border-t border-black/[0.06] py-24 md:py-32 dark:border-white/[0.06]">
      <div className="pointer-events-none absolute right-0 top-1/4 h-72 w-72 translate-x-1/3 rounded-full bg-brand-light/10 blur-[100px] dark:bg-brand-dark/12" />

      <div className="relative mx-auto max-w-6xl px-5 md:px-8">
        <Reveal>
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-ink-light/50 dark:text-ink-dark/45">
            Process
          </p>
          <h2 className="mt-4 max-w-xl font-sans text-3xl font-bold leading-[1.05] tracking-editorial text-ink-light md:text-4xl dark:text-ink-dark">
            A simple flow.{" "}
            <span className="font-serif text-[1.06em] italic text-brand-light dark:text-brand-dark">
              Serious
            </span>{" "}
            output.
          </h2>
        </Reveal>

        <div className="relative mx-auto mt-20 max-w-2xl">
          <div className="absolute left-[1.125rem] top-2 bottom-2 w-px bg-gradient-to-b from-brand-light/50 via-black/10 to-transparent dark:from-brand-dark/50 dark:via-white/10 md:left-8" />

          <Stagger className="space-y-14 md:space-y-16">
            {steps.map((s) => (
              <StaggerItem key={s.n}>
                <div className="relative flex gap-8 md:gap-12">
                  <div className="flex shrink-0 flex-col items-center">
                    <span className="flex h-9 w-9 items-center justify-center rounded-full border border-black/10 bg-white text-xs font-bold tracking-editorial text-ink-light shadow-sm dark:border-white/10 dark:bg-[#0a0a0a] dark:text-ink-dark md:h-11 md:w-11 md:text-sm">
                      {s.n}
                    </span>
                  </div>
                  <div className="pb-2 pt-0.5">
                    <h3 className="font-sans text-xl font-bold tracking-tight text-ink-light dark:text-ink-dark">
                      {s.title}
                    </h3>
                    <p className="mt-3 max-w-lg text-sm font-medium leading-relaxed text-ink-light/65 dark:text-ink-dark/60">
                      {s.body}
                    </p>
                  </div>
                </div>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </div>
    </section>
  );
}
