import { Check, X } from "lucide-react";
import { motion } from "framer-motion";
import { Reveal, Stagger, StaggerItem } from "./motion/Reveal";

const included = [
  "15 polished reels / month",
  "2 revision rounds",
  "Direct editor communication",
  "48–72hr standard turnaround",
  "Hook optimization",
  "On-brand captions included",
];

const agency = [
  { label: "Turnaround", them: "48–72 hours", agency: "1–2+ weeks typical" },
  { label: "Editing style", them: "Native short-form", agency: "Generic, templated" },
  { label: "Communication", them: "Direct with editor", agency: "Layers of account staff" },
  { label: "Monthly cost", them: "$550 focused retainer", agency: "$2k–$8k+ retainers" },
];

export function Pricing() {
  return (
    <section id="pricing" className="relative scroll-mt-28 py-24 md:py-32">
      <div className="pointer-events-none absolute left-0 top-1/3 h-80 w-80 -translate-x-1/4 rounded-full bg-brand-light/12 blur-[110px] dark:bg-brand-dark/14" />

      <div className="relative mx-auto max-w-6xl px-5 md:px-8">
        <Reveal>
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-ink-light/50 dark:text-ink-dark/45">
            Pricing
          </p>
          <h2 className="mt-4 max-w-2xl font-sans text-3xl font-bold leading-[1.05] tracking-editorial text-ink-light md:text-4xl dark:text-ink-dark">
            Premium output.{" "}
            <span className="font-serif text-[1.06em] italic text-brand-light dark:text-brand-dark">
              Creator
            </span>
            -friendly terms.
          </h2>
        </Reveal>

        <Stagger className="mt-16 grid gap-6 lg:grid-cols-2">
          <StaggerItem>
            <motion.article
              className="relative flex h-full flex-col overflow-hidden rounded-3xl border border-black/[0.08] bg-white p-8 shadow-[0_28px_90px_-34px_rgba(0,0,0,0.35)] dark:border-white/[0.09] dark:bg-[#080808] dark:shadow-[0_36px_100px_-40px_rgba(0,0,0,0.75)] md:p-10"
              whileHover={{ y: -4 }}
              transition={{ type: "spring", stiffness: 260, damping: 22 }}
            >
              <div className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full bg-brand-light/15 blur-3xl dark:bg-brand-dark/18" />
              <div className="relative">
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-ink-light/45 dark:text-ink-dark/40">
                  Monthly partnership
                </p>
                <div className="mt-4 flex items-baseline gap-2">
                  <span className="font-sans text-5xl font-bold tracking-editorial text-ink-light md:text-6xl dark:text-ink-dark">
                    $550
                  </span>
                  <span className="text-sm font-semibold text-ink-light/50 dark:text-ink-dark/45">
                    / month
                  </span>
                </div>
                <p className="mt-4 max-w-sm text-sm font-medium leading-relaxed text-ink-light/65 dark:text-ink-dark/60">
                  Everything you need to ship consistent, high-performing Reels — without the agency tax.
                </p>
                <ul className="mt-10 space-y-4">
                  {included.map((item) => (
                    <li key={item} className="flex gap-3 text-sm font-medium text-ink-light dark:text-ink-dark">
                      <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-brand-light/12 text-brand-light dark:bg-brand-dark/18 dark:text-brand-dark">
                        <Check className="h-3 w-3" strokeWidth={2.5} />
                      </span>
                      {item}
                    </li>
                  ))}
                </ul>
                <motion.a
                  href="#contact"
                  className="mt-10 inline-flex w-full items-center justify-center rounded-full bg-ink-light py-4 text-sm font-semibold text-white dark:bg-ink-dark dark:text-surface-dark"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  Start this plan
                </motion.a>
              </div>
            </motion.article>
          </StaggerItem>

          <StaggerItem>
            <motion.article
              className="flex h-full flex-col rounded-3xl border border-dashed border-black/15 bg-black/[0.02] p-8 dark:border-white/15 dark:bg-white/[0.02] md:p-10"
              whileHover={{ y: -2 }}
              transition={{ type: "spring", stiffness: 280, damping: 24 }}
            >
              <h3 className="font-sans text-xl font-bold tracking-tight text-ink-light dark:text-ink-dark">
                What agencies charge
              </h3>
              <p className="mt-2 text-sm font-medium text-ink-light/55 dark:text-ink-dark/50">
                Same category on paper. Different reality in the feed.
              </p>
              <div className="mt-8 space-y-5">
                {agency.map((row) => (
                  <div
                    key={row.label}
                    className="grid gap-3 border-b border-black/[0.06] pb-5 last:border-0 dark:border-white/[0.06]"
                  >
                    <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-ink-light/40 dark:text-ink-dark/35">
                      {row.label}
                    </p>
                    <div className="grid gap-2 sm:grid-cols-2">
                      <div className="rounded-xl border border-brand-light/25 bg-brand-light/[0.06] px-4 py-3 dark:border-brand-dark/30 dark:bg-brand-dark/[0.08]">
                        <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-brand-light dark:text-brand-dark">
                          With edit.
                        </p>
                        <p className="mt-1 text-sm font-semibold text-ink-light dark:text-ink-dark">{row.them}</p>
                      </div>
                      <div className="rounded-xl border border-black/10 px-4 py-3 dark:border-white/10">
                        <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-ink-light/40 dark:text-ink-dark/35">
                          Typical agency
                        </p>
                        <p className="mt-1 flex items-start gap-2 text-sm font-medium text-ink-light/55 dark:text-ink-dark/50">
                          <X className="mt-0.5 h-4 w-4 shrink-0 text-ink-light/35 dark:text-ink-dark/35" strokeWidth={2} />
                          {row.agency}
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </motion.article>
          </StaggerItem>
        </Stagger>
      </div>
    </section>
  );
}
