import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Reveal, SectionHeading } from "./Reveal";

const flavors = [
  {
    name: "Midnight Cacao",
    tag: "Best seller",
    desc: "Single-origin cacao, dark chocolate shavings, and a hint of sea salt. Dessert-level flavor, athlete-level macros.",
    macros: { protein: "24g", fiber: "6g", sugar: "0g added" },
    swatch: "from-pine-800 to-pine-950",
  },
  {
    name: "Berry Summit",
    tag: "Fan favorite",
    desc: "Freeze-dried strawberries and raspberries folded through creamy oats. Bright, tart, and naturally sweet.",
    macros: { protein: "24g", fiber: "7g", sugar: "0g added" },
    swatch: "from-rose-400 to-rose-600",
  },
  {
    name: "Cinnamon Ridge",
    tag: "Cozy classic",
    desc: "Baked apple, Ceylon cinnamon, and toasted pecan. Tastes like apple pie — reads like a nutrition plan.",
    macros: { protein: "24g", fiber: "6g", sugar: "0g added" },
    swatch: "from-honey-400 to-honey-600",
  },
];

export default function Showcase() {
  const [active, setActive] = useState(0);
  const flavor = flavors[active];

  return (
    <section id="flavors" className="relative overflow-hidden bg-white py-24 sm:py-32">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="absolute bottom-0 left-[-10%] h-96 w-96 rounded-full bg-pine-50 blur-3xl" />
        <div className="absolute right-[-8%] top-10 h-80 w-80 rounded-full bg-honey-300/20 blur-3xl" />
      </div>

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6">
        <SectionHeading
          eyebrow="The lineup"
          title="Three flavors. One standard: exceptional."
          copy="Every flavor shares the same Alpine Protein Blend base — pick your mood, keep your macros."
        />

        <div className="mt-16 grid items-center gap-12 lg:grid-cols-2">
          <Reveal className="relative order-2 lg:order-1">
            <div className="relative overflow-hidden rounded-[2.5rem] shadow-2xl shadow-pine-900/20 ring-1 ring-pine-900/10">
              <img
                src="/images/flavors.png"
                alt="Three bowls of Alpine Oats: Midnight Cacao, Berry Summit, and Cinnamon Ridge"
                className="aspect-[4/3] w-full object-cover"
                loading="lazy"
              />
            </div>
            <div className="glass animate-float-slower absolute -bottom-5 left-6 rounded-2xl px-5 py-3.5 shadow-lg shadow-pine-900/10">
              <p className="text-xs font-semibold uppercase tracking-wide text-pine-900/50">Every single bowl</p>
              <p className="font-display text-lg font-semibold text-pine-900">24g protein · 0g added sugar</p>
            </div>
          </Reveal>

          <Reveal delay={0.1} className="order-1 lg:order-2">
            <div className="flex flex-wrap gap-2" role="tablist" aria-label="Flavor selector">
              {flavors.map((f, i) => (
                <button
                  key={f.name}
                  role="tab"
                  aria-selected={active === i}
                  onClick={() => setActive(i)}
                  className={`rounded-full px-5 py-2.5 text-sm font-semibold transition-all duration-300 ${
                    active === i
                      ? "bg-pine-800 text-cream-50 shadow-lg shadow-pine-900/25"
                      : "border border-pine-200 bg-white text-pine-800 hover:border-pine-300 hover:bg-pine-50"
                  }`}
                >
                  {f.name}
                </button>
              ))}
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={flavor.name}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                className="mt-8"
              >
                <div className="flex items-center gap-3">
                  <span className={`h-10 w-10 rounded-2xl bg-gradient-to-br ${flavor.swatch} shadow-md`} aria-hidden="true" />
                  <div>
                    <span className="text-xs font-semibold uppercase tracking-widest text-honey-600">{flavor.tag}</span>
                    <h3 className="font-display text-2xl font-semibold text-pine-950">{flavor.name}</h3>
                  </div>
                </div>
                <p className="mt-4 text-lg leading-relaxed text-pine-900/70">{flavor.desc}</p>

                <dl className="mt-6 grid grid-cols-3 gap-3">
                  {Object.entries(flavor.macros).map(([k, v]) => (
                    <div key={k} className="rounded-2xl border border-pine-100 bg-cream-50 px-4 py-3 text-center">
                      <dd className="font-display text-xl font-semibold text-pine-800">{v}</dd>
                      <dt className="mt-0.5 text-[11px] font-medium uppercase tracking-wide text-pine-900/50">{k}</dt>
                    </div>
                  ))}
                </dl>

                <a
                  href="#pricing"
                  className="group mt-8 inline-flex items-center gap-2 rounded-full bg-pine-800 px-6 py-3 text-sm font-semibold text-cream-50 shadow-lg shadow-pine-900/25 transition-all duration-300 hover:-translate-y-0.5 hover:bg-pine-700"
                >
                  Add {flavor.name} to my box
                  <svg className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M5 12h14M12 5l7 7-7 7" />
                  </svg>
                </a>
              </motion.div>
            </AnimatePresence>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
