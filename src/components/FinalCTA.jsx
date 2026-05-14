import { motion } from "framer-motion";
import { Reveal } from "./motion/Reveal";

export function FinalCTA() {
  return (
    <section
      id="contact"
      className="relative scroll-mt-28 py-28 md:py-36"
    >
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute left-1/2 top-1/2 h-[min(90vw,560px)] w-[min(90vw,560px)] -translate-x-1/2 -translate-y-1/2 rounded-full bg-brand-light/20 blur-[130px] dark:bg-brand-dark/22" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_0%,rgba(255,255,255,0.9)_70%)] dark:bg-[radial-gradient(circle_at_center,transparent_0%,rgba(5,5,5,0.92)_72%)]" />
      </div>

      <div className="relative mx-auto max-w-3xl px-5 text-center md:px-8">
        <Reveal>
          <p className="text-xs font-semibold uppercase tracking-[0.24em] text-ink-light/50 dark:text-ink-dark/45">
            Let&apos;s work
          </p>
          <h2 className="mt-6 font-sans text-[clamp(2rem,5vw,3.25rem)] font-bold leading-[1.02] tracking-editorial text-ink-light dark:text-ink-dark">
            Your content deserves{" "}
            <span className="font-serif text-[1.06em] italic text-brand-light dark:text-brand-dark">
              better
            </span>{" "}
            editing.
          </h2>
          <p className="mx-auto mt-6 max-w-lg text-base font-medium leading-relaxed text-ink-light/65 dark:text-ink-dark/60">
            Tell us about your channel, your bottleneck, and the reels you want to see in the next 30 days.
          </p>
          <motion.a
            href="mailto:hello@edit.studio?subject=Book%20a%20call%20%E2%80%94%20edit."
            className="mt-10 inline-flex items-center justify-center rounded-full bg-brand-light px-10 py-4 text-sm font-semibold text-white shadow-[0_0_0_1px_rgba(255,255,255,0.12)_inset,0_24px_70px_-24px_rgba(52,58,235,0.55)] dark:bg-brand-dark dark:shadow-[0_0_0_1px_rgba(255,255,255,0.1)_inset,0_28px_80px_-26px_rgba(74,82,255,0.45)]"
            whileHover={{ scale: 1.05, y: -2 }}
            whileTap={{ scale: 0.98 }}
            transition={{ type: "spring", stiffness: 360, damping: 20 }}
          >
            Book a Call
          </motion.a>
          <p className="mt-6 text-xs font-medium text-ink-light/45 dark:text-ink-dark/40">
            Limited monthly slots to protect turnaround quality.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
