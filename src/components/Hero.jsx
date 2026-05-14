import { motion, useScroll, useTransform } from "framer-motion";
import { ChevronDown, Play } from "lucide-react";
import { useRef } from "react";

function ReelCard({ src, title, subtitle, className, style, delay }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 36, rotate: -2 }}
      animate={{ opacity: 1, y: 0, rotate: 0 }}
      transition={{ delay, duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
      style={style}
      className={`absolute w-[min(42vw,220px)] overflow-hidden rounded-2xl border border-black/[0.08] bg-white shadow-[0_24px_80px_-20px_rgba(0,0,0,0.35)] dark:border-white/[0.08] dark:bg-[#0c0c0c] dark:shadow-[0_30px_90px_-24px_rgba(0,0,0,0.75)] ${className}`}
    >
      <div className="relative aspect-[9/16]">
        <div className="absolute inset-0 bg-gradient-to-b from-black/25 via-transparent to-black/55 dark:from-black/40" />
        <img
          src={src}
          alt=""
          role="presentation"
          className="h-full w-full object-cover"
          loading="eager"
        />
        <div className="absolute inset-0 flex items-center justify-center">
          <span className="flex h-12 w-12 items-center justify-center rounded-full bg-white/90 text-ink-light shadow-lg backdrop-blur dark:bg-white/10 dark:text-white">
            <Play className="ml-0.5 h-5 w-5 fill-current" />
          </span>
        </div>
        <div className="absolute bottom-0 left-0 right-0 space-y-0.5 p-4">
          <p className="text-xs font-semibold uppercase tracking-[0.12em] text-white/80">
            {subtitle}
          </p>
          <p className="text-sm font-semibold text-white">{title}</p>
        </div>
      </div>
    </motion.div>
  );
}

export function Hero() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  const y1 = useTransform(scrollYProgress, [0, 1], [0, -60]);
  const y2 = useTransform(scrollYProgress, [0, 1], [0, -100]);
  const y3 = useTransform(scrollYProgress, [0, 1], [0, -40]);

  return (
    <section
      ref={ref}
      className="relative min-h-[100svh] overflow-hidden pt-28 md:pt-32"
    >
      <div className="pointer-events-none absolute inset-0">
        <motion.div
          aria-hidden
          className="absolute left-1/2 top-[18%] h-[min(70vw,520px)] w-[min(70vw,520px)] -translate-x-1/2 rounded-full bg-brand-light/18 blur-[120px] dark:bg-brand-dark/22"
          animate={{ opacity: [0.55, 0.85, 0.55], scale: [1, 1.05, 1] }}
          transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
        />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_0%,rgba(0,0,0,0.04)_100%)] dark:bg-[radial-gradient(ellipse_at_center,transparent_0%,rgba(0,0,0,0.55)_100%)]" />
      </div>

      <div className="relative z-10 mx-auto grid max-w-6xl gap-14 px-5 pb-24 md:grid-cols-2 md:items-center md:gap-10 md:px-8 md:pb-32">
        <div className="max-w-xl">
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="mb-6 text-xs font-semibold uppercase tracking-[0.2em] text-ink-light/50 dark:text-ink-dark/45"
          >
            Short-form editing studio
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.08, duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
            className="text-balance font-sans text-[clamp(2.5rem,6vw,4.25rem)] font-bold leading-[0.95] tracking-editorial text-ink-light dark:text-ink-dark"
          >
            Stop wasting time with editors who do not{" "}
            <span className="font-serif text-[1.05em] italic text-brand-light dark:text-brand-dark">
              understand
            </span>{" "}
            content.
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.18, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="mt-7 max-w-md text-base font-medium leading-relaxed text-ink-light/70 dark:text-ink-dark/65"
          >
            We turn raw clips into reels people actually watch — built for creators,
            brands, and personal brands who care about retention, not filler.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.28, duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            className="mt-10 flex flex-wrap items-center gap-4"
          >
            <motion.a
              href="#contact"
              className="inline-flex items-center justify-center rounded-full bg-brand-light px-7 py-3.5 text-sm font-semibold text-white shadow-[0_0_0_1px_rgba(52,58,235,0.35),0_18px_50px_-18px_rgba(52,58,235,0.55)] dark:bg-brand-dark dark:shadow-[0_0_0_1px_rgba(74,82,255,0.4),0_22px_60px_-20px_rgba(74,82,255,0.45)]"
              whileHover={{ scale: 1.04, y: -1 }}
              whileTap={{ scale: 0.98 }}
              transition={{ type: "spring", stiffness: 380, damping: 22 }}
            >
              Book a Call
            </motion.a>
            <motion.a
              href="#pricing"
              className="inline-flex items-center justify-center rounded-full border border-black/10 bg-white/60 px-7 py-3.5 text-sm font-semibold text-ink-light backdrop-blur-sm transition-colors hover:border-brand-light/35 dark:border-white/15 dark:bg-white/[0.04] dark:text-ink-dark dark:hover:border-brand-dark/40"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              View pricing
            </motion.a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.45, duration: 0.6 }}
            className="mt-12 flex flex-wrap gap-x-8 gap-y-3 border-t border-black/5 pt-8 text-xs font-medium uppercase tracking-[0.16em] text-ink-light/45 dark:border-white/[0.07] dark:text-ink-dark/40"
          >
            <span>48–72hr turnaround</span>
            <span>Retention-first pacing</span>
            <span>Direct with editors</span>
          </motion.div>
        </div>

        <div className="relative mx-auto h-[min(68vh,520px)] w-full max-w-[380px] md:mx-0 md:max-w-none">
          <div className="relative mx-auto h-full w-full max-w-[340px] md:max-w-[420px]">
            <motion.div style={{ y: y2 }} className="absolute right-0 top-[6%] md:right-[-4%]">
              <ReelCard
                src="https://images.unsplash.com/photo-1611162617474-5b21e879e113?w=600&q=80"
                title="Hook in 0.8s"
                subtitle="Beauty · 1.2M"
                delay={0.35}
                className="rotate-[4deg]"
              />
            </motion.div>
            <motion.div style={{ y: y1 }} className="absolute left-0 top-[22%] md:left-[-6%]">
              <ReelCard
                src="https://images.unsplash.com/photo-1557804506-669a67965ba0?w=600&q=80"
                title="Cut for saves"
                subtitle="Founder POV"
                delay={0.5}
                className="rotate-[-5deg] scale-[0.95]"
              />
            </motion.div>
            <motion.div style={{ y: y3 }} className="absolute left-[12%] bottom-[-2%] md:left-[8%]">
              <ReelCard
                src="https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?w=600&q=80"
                title="Native rhythm"
                subtitle="Travel · Series"
                delay={0.65}
                className="rotate-[-2deg]"
              />
            </motion.div>
          </div>
        </div>
      </div>

      <motion.a
        href="#marquee"
        aria-label="Scroll to content"
        className="absolute bottom-6 left-1/2 z-20 flex -translate-x-1/2 flex-col items-center gap-1 text-ink-light/35 dark:text-ink-dark/35"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1, y: [0, 6, 0] }}
        transition={{
          opacity: { delay: 1, duration: 0.5 },
          y: { repeat: Infinity, duration: 2.2, ease: "easeInOut" },
        }}
      >
        <span className="text-[10px] font-semibold uppercase tracking-[0.28em]">Scroll</span>
        <ChevronDown className="h-4 w-4" strokeWidth={1.5} />
      </motion.a>
    </section>
  );
}
