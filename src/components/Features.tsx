import { motion } from "framer-motion";
import { Reveal, SectionHeading, staggerContainer, staggerItem } from "./Reveal";

const features = [
  {
    icon: (
      <path d="M13 2L4.5 13.5h5L9.5 22 19 9.5h-5.5L13 2z" />
    ),
    title: "24g complete protein",
    copy: "Whole oat protein paired with ultra-filtered whey isolate hits every essential amino acid — no chalky texture, no compromise.",
  },
  {
    icon: (
      <>
        <circle cx="12" cy="12" r="9" />
        <path d="M12 7v5l3.5 2" />
      </>
    ),
    title: "4+ hours of steady energy",
    copy: "Low-GI, slow-release carbs keep blood sugar level so you skip the 11am crash and the vending machine that comes with it.",
  },
  {
    icon: (
      <path d="M12 3c-4 4.5-7 7.6-7 11a7 7 0 0014 0c0-3.4-3-6.5-7-11z" />
    ),
    title: "Zero added sugar",
    copy: "Naturally sweetened with real fruit and a whisper of monk fruit. Nothing artificial. Nothing you'd need to burn off later.",
  },
  {
    icon: (
      <>
        <path d="M12 22s8-3.5 8-10V5l-8-3-8 3v7c0 6.5 8 10 8 10z" />
        <path d="M9 12l2 2 4-4.5" />
      </>
    ),
    title: "Clean, traceable sourcing",
    copy: "Single-origin alpine oats grown above 800m, cold-milled within 48 hours of harvest. Every batch is third-party lab tested.",
  },
  {
    icon: (
      <>
        <path d="M4 19h16" />
        <path d="M6 19V9.5L12 4l6 5.5V19" />
        <path d="M10 19v-5h4v5" />
      </>
    ),
    title: "Ready in 3 minutes",
    copy: "Stovetop, microwave, or overnight — Alpine Oats fits your morning, not the other way around. Just add liquid and go.",
  },
  {
    icon: (
      <>
        <circle cx="12" cy="12" r="3" />
        <path d="M12 2v3M12 19v3M2 12h3M19 12h3M4.9 4.9l2.1 2.1M17 17l2.1 2.1M19.1 4.9L17 7M7 17l-2.1 2.1" />
      </>
    ),
    title: "6g fiber + gut support",
    copy: "Beta-glucan fiber and prebiotic inulin feed the microbiome that runs your energy, immunity, and focus all day long.",
  },
];

export default function Features() {
  return (
    <section id="features" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <SectionHeading
          eyebrow="Why Alpine Oats"
          title={
            <>
              Engineered like a supplement.{" "}
              <span className="bg-gradient-to-r from-pine-600 to-pine-400 bg-clip-text text-transparent">
                Tastes like breakfast.
              </span>
            </>
          }
          copy="We obsessed over every gram so you don't have to. One bowl replaces your protein shake, your granola bar, and your mid-morning regret."
        />

        <motion.ul
          variants={staggerContainer}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-80px" }}
          className="mt-16 grid gap-5 sm:grid-cols-2 lg:grid-cols-3"
        >
          {features.map((f) => (
            <motion.li
              key={f.title}
              variants={staggerItem}
              className="group relative overflow-hidden rounded-3xl border border-pine-100 bg-white/70 p-7 shadow-sm transition-all duration-300 hover:-translate-y-1.5 hover:border-pine-200 hover:shadow-xl hover:shadow-pine-900/8"
            >
              <div
                aria-hidden="true"
                className="absolute -right-10 -top-10 h-32 w-32 rounded-full bg-gradient-to-br from-pine-50 to-honey-300/20 opacity-0 blur-2xl transition-opacity duration-500 group-hover:opacity-100"
              />
              <div className="relative">
                <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-pine-600 to-pine-800 text-honey-300 shadow-md shadow-pine-900/20 transition-transform duration-300 group-hover:scale-110 group-hover:rotate-3">
                  <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    {f.icon}
                  </svg>
                </span>
                <h3 className="mt-5 font-display text-xl font-semibold text-pine-950">{f.title}</h3>
                <p className="mt-2.5 leading-relaxed text-pine-900/65">{f.copy}</p>
              </div>
            </motion.li>
          ))}
        </motion.ul>

        <Reveal delay={0.1} className="mt-12 text-center">
          <a
            href="#pricing"
            className="group inline-flex items-center gap-2 text-sm font-semibold text-pine-700 transition-colors hover:text-pine-600"
          >
            Compare the full nutrition label
            <svg className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M5 12h14M12 5l7 7-7 7" />
            </svg>
          </a>
        </Reveal>
      </div>
    </section>
  );
}
