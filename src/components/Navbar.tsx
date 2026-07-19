import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

const links = [
  { label: "Why Alpine", href: "#features" },
  { label: "Flavors", href: "#flavors" },
  { label: "Benefits", href: "#benefits" },
  { label: "Reviews", href: "#testimonials" },
  { label: "Pricing", href: "#pricing" },
  { label: "FAQ", href: "#faq" },
];

export function Logo({ light = false }: { light?: boolean }) {
  return (
    <a href="#top" className="flex items-center gap-2.5" aria-label="Alpine Oats home">
      <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-pine-600 to-pine-800 shadow-md shadow-pine-900/20">
        <svg viewBox="0 0 24 24" className="h-5 w-5 text-honey-400" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M3 19L9 7l3.5 6.5L15 9l6 10H3z" fill="currentColor" stroke="none" />
        </svg>
      </span>
      <span className={`font-display text-xl font-semibold tracking-tight ${light ? "text-cream-50" : "text-pine-950"}`}>
        Alpine&nbsp;Oats
      </span>
    </a>
  );
}

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <div
        className={`mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 transition-all duration-500 sm:px-6 ${
          scrolled ? "mt-3" : "mt-0"
        }`}
      >
        <div
          className={`flex w-full items-center justify-between rounded-2xl px-4 py-3 transition-all duration-500 sm:px-6 ${
            scrolled ? "glass shadow-lg shadow-pine-900/5" : "bg-transparent"
          }`}
        >
          <Logo />
          <nav className="hidden items-center gap-1 lg:flex" aria-label="Primary">
            {links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                className="rounded-full px-4 py-2 text-sm font-medium text-pine-900/70 transition-colors hover:bg-pine-50 hover:text-pine-800"
              >
                {l.label}
              </a>
            ))}
          </nav>
          <div className="flex items-center gap-3">
            <a
              href="#pricing"
              className="group relative hidden items-center gap-2 overflow-hidden rounded-full bg-pine-800 px-5 py-2.5 text-sm font-semibold text-cream-50 shadow-lg shadow-pine-900/25 transition-all duration-300 hover:-translate-y-0.5 hover:bg-pine-700 hover:shadow-xl hover:shadow-pine-900/30 sm:inline-flex"
            >
              Start your mornings
              <svg className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M5 12h14M12 5l7 7-7 7" />
              </svg>
            </a>
            <button
              className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-pine-50 text-pine-800 lg:hidden"
              onClick={() => setOpen((v) => !v)}
              aria-expanded={open}
              aria-label={open ? "Close menu" : "Open menu"}
            >
              <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
                {open ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
              </svg>
            </button>
          </div>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.nav
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.25, ease: "easeOut" }}
            className="glass mx-4 mt-2 rounded-2xl p-3 shadow-xl shadow-pine-900/10 lg:hidden"
            aria-label="Mobile"
          >
            {links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className="block rounded-xl px-4 py-3 text-sm font-medium text-pine-900/80 transition-colors hover:bg-pine-50"
              >
                {l.label}
              </a>
            ))}
            <a
              href="#pricing"
              onClick={() => setOpen(false)}
              className="mt-2 block rounded-xl bg-pine-800 px-4 py-3 text-center text-sm font-semibold text-cream-50"
            >
              Start your mornings
            </a>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
