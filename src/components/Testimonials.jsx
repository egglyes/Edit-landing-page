import { Quote } from "lucide-react";
import { Reveal, Stagger, StaggerItem } from "./motion/Reveal";

const quotes = [
  {
    name: "Maya Chen",
    role: "1.4M · Lifestyle",
    text: "Finally edits that feel like my voice — not a template. Saves are up and my comments actually make sense.",
  },
  {
    name: "Jordan Ellis",
    role: "Founder, personal brand",
    text: "We killed the agency middle layer. Turnaround is stupid fast and the hooks slap every time.",
  },
  {
    name: "Ava Romano",
    role: "Brand lead, skincare",
    text: "Our Reels finally match the quality of the product. Clean pacing, sharp captions, zero fluff.",
  },
];

export function Testimonials() {
  return (
    <section className="relative border-t border-black/[0.06] py-20 dark:border-white/[0.06]">
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <Reveal className="mb-12 flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-ink-light/50 dark:text-ink-dark/45">
              Proof
            </p>
            <h2 className="mt-2 font-sans text-2xl font-bold tracking-editorial text-ink-light md:text-3xl dark:text-ink-dark">
              Creators who outgrew generic edits.
            </h2>
          </div>
        </Reveal>

        <Stagger className="grid gap-5 md:grid-cols-3">
          {quotes.map((q) => (
            <StaggerItem key={q.name}>
              <figure className="flex h-full flex-col rounded-2xl border border-black/[0.07] bg-white/60 p-6 dark:border-white/[0.08] dark:bg-white/[0.03]">
                <Quote className="h-5 w-5 text-brand-light dark:text-brand-dark" strokeWidth={1.25} />
                <blockquote className="mt-4 flex-1 text-sm font-medium leading-relaxed text-ink-light/75 dark:text-ink-dark/70">
                  “{q.text}”
                </blockquote>
                <figcaption className="mt-6 border-t border-black/5 pt-5 text-sm dark:border-white/[0.06]">
                  <span className="font-bold text-ink-light dark:text-ink-dark">{q.name}</span>
                  <span className="mt-1 block text-xs font-medium uppercase tracking-[0.14em] text-ink-light/45 dark:text-ink-dark/40">
                    {q.role}
                  </span>
                </figcaption>
              </figure>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}
