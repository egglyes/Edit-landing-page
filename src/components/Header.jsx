import { AnimatePresence, motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import { useEffect, useState } from "react";
import { ThemeToggle } from "./ThemeToggle";

const links = [
  { href: "#why", label: "Why us" },
  { href: "#process", label: "Process" },
  { href: "#pricing", label: "Pricing" },
  { href: "#contact", label: "Contact" },
];

export function Header() {
  const [solid, setSolid] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setSolid(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <motion.header
      className={`fixed inset-x-0 top-0 z-50 transition-[background-color,box-shadow,border-color] duration-500 ${
        solid || open
          ? "border-b border-black/5 bg-white/80 shadow-[0_8px_30px_rgb(0,0,0,0.04)] backdrop-blur-xl dark:border-white/[0.06] dark:bg-[#050505]/75 dark:shadow-[0_12px_40px_rgb(0,0,0,0.45)]"
          : "border-b border-transparent bg-transparent"
      }`}
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-4 md:gap-6 md:px-8">
        <a href="#" className="group flex shrink-0 items-baseline gap-0.5" onClick={() => setOpen(false)}>
          <span className="font-sans text-lg font-bold tracking-editorial text-ink-light dark:text-ink-dark">
            edit
          </span>
          <span className="font-sans text-lg font-bold text-brand-light dark:text-brand-dark">.</span>
        </a>

        <nav className="hidden items-center gap-8 text-sm font-medium text-ink-light/70 dark:text-ink-dark/70 md:flex">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="relative transition-colors hover:text-ink-light dark:hover:text-ink-dark"
            >
              {l.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2 md:gap-3">
          <ThemeToggle />
          <motion.a
            href="#contact"
            className="group relative hidden overflow-hidden rounded-full bg-ink-light px-4 py-2 text-sm font-semibold text-white shadow-[0_0_0_1px_rgba(0,0,0,0.08)] sm:inline-flex dark:bg-ink-dark dark:text-surface-dark dark:shadow-[0_0_0_1px_rgba(255,255,255,0.08)]"
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.98 }}
            transition={{ type: "spring", stiffness: 400, damping: 22 }}
          >
            <span className="absolute inset-0 bg-gradient-to-r from-brand-light/0 via-brand-light/30 to-brand-light/0 opacity-0 transition-opacity duration-500 group-hover:opacity-100 dark:from-brand-dark/0 dark:via-brand-dark/35 dark:to-brand-dark/0" />
            <span className="relative">Book a Call</span>
          </motion.a>

          <button
            type="button"
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-black/10 bg-white/70 text-ink-light backdrop-blur-md dark:border-white/10 dark:bg-white/[0.06] dark:text-ink-dark md:hidden"
            aria-expanded={open}
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X className="h-5 w-5" strokeWidth={1.5} /> : <Menu className="h-5 w-5" strokeWidth={1.5} />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="border-t border-black/5 bg-white/95 backdrop-blur-xl dark:border-white/[0.06] dark:bg-[#050505]/95 md:hidden"
          >
            <nav className="mx-auto flex max-w-6xl flex-col gap-1 px-5 py-6">
              {links.map((l, i) => (
                <motion.a
                  key={l.href}
                  href={l.href}
                  initial={{ opacity: 0, x: -12 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.05 + i * 0.05, duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                  className="rounded-xl px-3 py-3 text-lg font-semibold tracking-tight text-ink-light dark:text-ink-dark"
                  onClick={() => setOpen(false)}
                >
                  {l.label}
                </motion.a>
              ))}
              <motion.a
                href="#contact"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2, duration: 0.35 }}
                className="mt-4 inline-flex items-center justify-center rounded-full bg-brand-light py-3.5 text-sm font-semibold text-white dark:bg-brand-dark"
                onClick={() => setOpen(false)}
              >
                Book a Call
              </motion.a>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
