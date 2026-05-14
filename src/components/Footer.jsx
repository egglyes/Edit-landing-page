import { Instagram, Linkedin, Twitter } from "lucide-react";

const footerLinks = [
  { href: "#why", label: "Why us" },
  { href: "#process", label: "Process" },
  { href: "#pricing", label: "Pricing" },
  { href: "#contact", label: "Book" },
];

const social = [
  { href: "https://instagram.com", label: "Instagram", icon: Instagram },
  { href: "https://twitter.com", label: "X", icon: Twitter },
  { href: "https://linkedin.com", label: "LinkedIn", icon: Linkedin },
];

export function Footer() {
  return (
    <footer className="border-t border-black/[0.06] py-14 dark:border-white/[0.06]">
      <div className="mx-auto flex max-w-6xl flex-col gap-10 px-5 md:flex-row md:items-center md:justify-between md:px-8">
        <div>
          <a href="#" className="inline-flex items-baseline text-lg font-bold tracking-editorial">
            <span className="text-ink-light dark:text-ink-dark">edit</span>
            <span className="text-brand-light dark:text-brand-dark">.</span>
          </a>
          <p className="mt-3 max-w-xs text-sm font-medium text-ink-light/50 dark:text-ink-dark/45">
            Instagram Reels editing for creators who are serious about attention.
          </p>
        </div>

        <nav className="flex flex-wrap gap-x-8 gap-y-3 text-sm font-semibold text-ink-light/60 dark:text-ink-dark/55">
          {footerLinks.map((l) => (
            <a key={l.href} href={l.href} className="transition-colors hover:text-ink-light dark:hover:text-ink-dark">
              {l.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-4">
          {social.map(({ href, label, icon: Icon }) => (
            <a
              key={label}
              href={href}
              target="_blank"
              rel="noreferrer"
              aria-label={label}
              className="flex h-10 w-10 items-center justify-center rounded-full border border-black/10 text-ink-light/55 transition-colors hover:border-brand-light/35 hover:text-ink-light dark:border-white/10 dark:text-ink-dark/55 dark:hover:border-brand-dark/40 dark:hover:text-ink-dark"
            >
              <Icon className="h-[18px] w-[18px]" strokeWidth={1.5} />
            </a>
          ))}
        </div>
      </div>
      <div className="mx-auto mt-12 max-w-6xl px-5 text-xs font-medium text-ink-light/40 md:px-8 dark:text-ink-dark/35">
        © {new Date().getFullYear()} edit. All rights reserved.
      </div>
    </footer>
  );
}
