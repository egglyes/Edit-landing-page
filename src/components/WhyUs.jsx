import { Film, MessageCircle, Target, Zap } from "lucide-react";
import { Reveal, Stagger, StaggerItem } from "./motion/Reveal";

const features = [
  {
    icon: Target,
    title: "Retention-first edits",
    body: "Every cut earns the next second. Pacing, payoffs, and pattern interrupts tuned for real watch time.",
  },
  {
    icon: Zap,
    title: "Fast delivery",
    body: "Turnaround in 48–72 hours without the chaos. You ship footage; we ship ready-to-post reels.",
  },
  {
    icon: MessageCircle,
    title: "Direct communication",
    body: "No account managers reading scripts. You talk to the editor shaping your content.",
  },
  {
    icon: Film,
    title: "Native Instagram rhythm",
    body: "Edits that feel native to the feed — not recycled YouTube cuts with a vertical crop.",
  },
];

export function WhyUs() {
  return (
    <section id="why" className="relative scroll-mt-28 py-24 md:py-32">
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <Reveal>
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-ink-light/50 dark:text-ink-dark/45">
            Why edit.
          </p>
          <h2 className="mt-4 max-w-2xl font-sans text-3xl font-bold leading-[1.05] tracking-editorial text-ink-light md:text-4xl dark:text-ink-dark">
            Built for creators who are done with{" "}
            <span className="font-serif text-[1.08em] italic text-brand-light dark:text-brand-dark">
              slow
            </span>{" "}
            and generic.
          </h2>
        </Reveal>

        <Stagger className="mt-16 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {features.map((f) => (
            <StaggerItem key={f.title}>
              <article className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-black/[0.07] bg-white/70 p-7 shadow-[0_18px_60px_-28px_rgba(0,0,0,0.25)] transition-all duration-500 hover:-translate-y-1 hover:border-brand-light/25 hover:shadow-[0_28px_80px_-30px_rgba(52,58,235,0.22)] dark:border-white/[0.08] dark:bg-white/[0.03] dark:shadow-[0_24px_70px_-34px_rgba(0,0,0,0.65)] dark:hover:border-brand-dark/35 dark:hover:shadow-[0_32px_90px_-36px_rgba(74,82,255,0.18)]">
                <div className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100">
                  <div className="absolute -right-10 -top-10 h-32 w-32 rounded-full bg-brand-light/10 blur-2xl dark:bg-brand-dark/15" />
                </div>
                <f.icon
                  className="relative h-5 w-5 text-brand-light dark:text-brand-dark"
                  strokeWidth={1.25}
                />
                <h3 className="relative mt-5 font-sans text-lg font-bold tracking-tight text-ink-light dark:text-ink-dark">
                  {f.title}
                </h3>
                <p className="relative mt-3 text-sm font-medium leading-relaxed text-ink-light/65 dark:text-ink-dark/60">
                  {f.body}
                </p>
              </article>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}
