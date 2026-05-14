import { motion } from "framer-motion";
import { Palette } from "lucide-react";
import { Reveal } from "./motion/Reveal";

const items = [
  "Curated font system",
  "Color palette for feed cohesion",
  "Caption style guide",
  "Thumbnail direction",
  "Reel identity system",
];

export function BrandingAddon() {
  return (
    <section className="relative border-t border-black/[0.06] py-20 dark:border-white/[0.06]">
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <Reveal>
          <div className="relative overflow-hidden rounded-3xl border border-brand-light/20 bg-gradient-to-br from-brand-light/[0.07] via-white to-white p-8 shadow-[0_24px_80px_-30px_rgba(52,58,235,0.25)] dark:border-brand-dark/25 dark:from-brand-dark/[0.12] dark:via-[#070707] dark:to-[#050505] dark:shadow-[0_28px_90px_-32px_rgba(74,82,255,0.2)] md:p-12">
            <div className="pointer-events-none absolute -right-20 top-0 h-64 w-64 rounded-full bg-brand-light/20 blur-[90px] dark:bg-brand-dark/25" />

            <div className="relative grid gap-10 md:grid-cols-[1.1fr_1fr] md:items-center">
              <div>
                <div className="inline-flex items-center gap-2 rounded-full border border-black/10 bg-white/80 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.18em] text-ink-light/60 backdrop-blur dark:border-white/10 dark:bg-white/[0.06] dark:text-ink-dark/55">
                  <Palette className="h-3.5 w-3.5 text-brand-light dark:text-brand-dark" strokeWidth={1.5} />
                  Add-on
                </div>
                <h2 className="mt-5 font-sans text-3xl font-bold tracking-editorial text-ink-light md:text-4xl dark:text-ink-dark">
                  Branding kit
                </h2>
                <p className="mt-3 max-w-md text-sm font-medium leading-relaxed text-ink-light/65 dark:text-ink-dark/60">
                  One-time system so every reel feels unmistakably yours — before we even touch timeline.
                </p>
                <div className="mt-8 flex items-baseline gap-2">
                  <span className="font-sans text-4xl font-bold tracking-editorial text-ink-light dark:text-ink-dark">
                    $250
                  </span>
                  <span className="text-sm font-semibold text-ink-light/50 dark:text-ink-dark/45">one-time</span>
                </div>
              </div>

              <ul className="space-y-3">
                {items.map((item) => (
                  <li
                    key={item}
                    className="flex items-center gap-3 rounded-2xl border border-black/[0.06] bg-white/70 px-4 py-3 text-sm font-semibold text-ink-light dark:border-white/[0.08] dark:bg-white/[0.04] dark:text-ink-dark"
                  >
                    <span className="h-1.5 w-1.5 rounded-full bg-brand-light dark:bg-brand-dark" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            <motion.a
              href="#contact"
              className="relative mt-10 inline-flex items-center justify-center rounded-full bg-ink-light px-8 py-3.5 text-sm font-semibold text-white dark:bg-ink-dark dark:text-surface-dark"
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
            >
              Add to your project
            </motion.a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
