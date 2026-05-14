import { motion } from "framer-motion";
import { Moon, Sun } from "lucide-react";
import { useTheme } from "../context/ThemeContext";

export function ThemeToggle() {
  const { theme, toggleTheme, mounted } = useTheme();

  if (!mounted) {
    return (
      <span
        className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-black/10 bg-white/60 dark:border-white/10 dark:bg-white/5"
        aria-hidden
      />
    );
  }

  const isDark = theme === "dark";

  return (
    <motion.button
      type="button"
      onClick={toggleTheme}
      aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
      className="group relative inline-flex h-10 w-10 items-center justify-center overflow-hidden rounded-full border border-black/10 bg-white/70 shadow-sm backdrop-blur-md transition-colors hover:border-brand-light/30 dark:border-white/10 dark:bg-white/[0.06] dark:hover:border-brand-dark/40"
      whileTap={{ scale: 0.94 }}
      layout
    >
      <motion.span
        className="absolute inset-0 rounded-full bg-gradient-to-br from-brand-light/10 to-transparent dark:from-brand-dark/15"
        initial={false}
        animate={{ opacity: isDark ? 1 : 0.4 }}
        transition={{ duration: 0.45 }}
      />
      <motion.span
        key={isDark ? "moon" : "sun"}
        initial={{ rotate: -40, opacity: 0, scale: 0.6 }}
        animate={{ rotate: 0, opacity: 1, scale: 1 }}
        exit={{ opacity: 0 }}
        transition={{ type: "spring", stiffness: 380, damping: 26 }}
        className="relative text-ink-light dark:text-ink-dark"
      >
        {isDark ? <Moon className="h-[18px] w-[18px]" strokeWidth={1.5} /> : <Sun className="h-[18px] w-[18px]" strokeWidth={1.5} />}
      </motion.span>
    </motion.button>
  );
}
