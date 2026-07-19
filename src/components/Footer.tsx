import { Logo } from "./Navbar";

const columns = [
  {
    title: "Product",
    links: ["Why Alpine", "Flavors", "Nutrition facts", "Pricing", "Gift boxes"],
  },
  {
    title: "Company",
    links: ["Our story", "Sourcing & farms", "Sustainability", "Careers", "Press kit"],
  },
  {
    title: "Support",
    links: ["FAQ", "Shipping & returns", "Manage subscription", "Contact us", "Refer a friend"],
  },
];

const socials = [
  {
    label: "Instagram",
    path: (
      <>
        <rect x="3" y="3" width="18" height="18" rx="5" />
        <circle cx="12" cy="12" r="4" />
        <circle cx="17.2" cy="6.8" r="1" fill="currentColor" stroke="none" />
      </>
    ),
  },
  {
    label: "TikTok",
    path: <path d="M15 4v9.5a4 4 0 11-3-3.87M15 4c.5 2.5 2 4 5 4.3" />,
  },
  {
    label: "YouTube",
    path: (
      <>
        <rect x="2.5" y="6" width="19" height="12" rx="3" />
        <path d="M10.5 9.75L15 12l-4.5 2.25v-4.5z" fill="currentColor" stroke="none" />
      </>
    ),
  },
  {
    label: "X",
    path: <path d="M4 4l16 16M20 4L4 20" />,
  },
];

export default function Footer() {
  return (
    <footer className="border-t border-pine-100 bg-cream-100">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6">
        <div className="grid gap-12 lg:grid-cols-[1.2fr_2fr]">
          <div className="max-w-sm">
            <Logo />
            <p className="mt-4 leading-relaxed text-pine-900/60">
              High-protein, slow-release oats crafted for people who take their mornings seriously.
              Grown high, milled fresh, eaten daily.
            </p>
            <div className="mt-6 flex gap-2">
              {socials.map((s) => (
                <a
                  key={s.label}
                  href="#top"
                  aria-label={s.label}
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-pine-200 bg-white text-pine-700 transition-all duration-300 hover:-translate-y-0.5 hover:border-pine-300 hover:bg-pine-800 hover:text-cream-50"
                >
                  <svg viewBox="0 0 24 24" className="h-4.5 w-4.5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    {s.path}
                  </svg>
                </a>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3">
            {columns.map((col) => (
              <nav key={col.title} aria-label={col.title}>
                <h3 className="text-xs font-bold uppercase tracking-[0.18em] text-pine-900/45">{col.title}</h3>
                <ul className="mt-4 space-y-3">
                  {col.links.map((l) => (
                    <li key={l}>
                      <a href="#top" className="text-sm text-pine-900/70 transition-colors hover:text-pine-600">
                        {l}
                      </a>
                    </li>
                  ))}
                </ul>
              </nav>
            ))}
          </div>
        </div>

        <div className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-pine-200/70 pt-8 sm:flex-row">
          <p className="text-xs text-pine-900/50">
            © {new Date().getFullYear()} Alpine Oats Co. All rights reserved. Milled with care in the high country.
          </p>
          <div className="flex gap-6 text-xs text-pine-900/50">
            <a href="#top" className="transition-colors hover:text-pine-700">Privacy</a>
            <a href="#top" className="transition-colors hover:text-pine-700">Terms</a>
            <a href="#top" className="transition-colors hover:text-pine-700">Accessibility</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
