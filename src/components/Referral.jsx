import { motion } from "framer-motion";
import { Reveal } from "./motion/Reveal";

export function Referral() {
  return (
    <section className="relative py-20 md:py-24">
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <Reveal>
          <div className="flex flex-col items-start justify-between gap-8 border-y border-black/[0.06] py-14 md:flex-row md:items-center dark:border-white/[0.06]">
            <p className="max-w-2xl font-sans text-2xl font-bold leading-[1.1] tracking-editorial text-ink-light md:text-3xl dark:text-ink-dark">
              Refer{" "}
              <span className="font-serif text-[1.08em] italic text-brand-light dark:text-brand-dark">
                three
              </span>{" "}
              creators. Get{" "}
              <span className="font-serif text-[1.08em] italic text-brand-light dark:text-brand-dark">
                $100 off
              </span>{" "}
              your next month.
            </p>
            <motion.a
              href="#contact"
              className="shrink-0 text-sm font-semibold uppercase tracking-[0.18em] text-ink-light/55 underline decoration-brand-light/40 underline-offset-8 transition-colors hover:text-ink-light dark:text-ink-dark/50 dark:decoration-brand-dark/40 dark:hover:text-ink-dark"
              whileHover={{ x: 4 }}
            >
              Share the link
            </motion.a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
