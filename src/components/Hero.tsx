import { motion, useReducedMotion } from "framer-motion";

const ease = [0.22, 1, 0.36, 1] as const;

const stats = [
  { value: "24g", label: "protein per bowl" },
  { value: "0g", label: "added sugar" },
  { value: "3min", label: "to ready" },
];

export default function Hero() {
  const reduce = useReducedMotion();

  return (
    <section id="top" className="relative overflow-hidden pt-28 sm:pt-32">
      {/* Ambient background */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="absolute -top-40 right-[-10%] h-[34rem] w-[34rem] rounded-full bg-gradient-to-br from-pine-100 via-pine-50 to-transparent blur-3xl" />
        <div className="absolute top-1/3 left-[-15%] h-[28rem] w-[28rem] rounded-full bg-gradient-to-tr from-honey-300/30 via-cream-200 to-transparent blur-3xl" />
      </div>

      <div className="relative mx-auto grid max-w-7xl items-center gap-14 px-4 pb-16 sm:px-6 lg:grid-cols-2 lg:gap-8 lg:pb-24">
        {/* Copy */}
        <div className="max-w-xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease }}
            className="inline-flex items-center gap-2 rounded-full border border-pine-100 bg-white/70 px-4 py-1.5 text-xs font-semibold text-pine-700 shadow-sm backdrop-blur"
          >
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full rounded-full bg-pine-400" style={{ animation: reduce ? "none" : "pulse-ring 1.8s ease-out infinite" }} />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-pine-500" />
            </span>
            New — Alpine Protein Blend v2, now 24g per serving
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.08, ease }}
            className="mt-6 font-display text-5xl leading-[1.04] tracking-tight text-pine-950 text-balance sm:text-6xl lg:text-[4.2rem]"
          >
            The breakfast your{" "}
            <span className="relative whitespace-nowrap">
              <span className="relative z-10 bg-gradient-to-r from-pine-600 to-pine-400 bg-clip-text text-transparent">
                macros
              </span>
              <svg className="absolute -bottom-1 left-0 h-3 w-full text-honey-400" viewBox="0 0 120 12" preserveAspectRatio="none" aria-hidden="true">
                <path d="M2 9c30-6 80-6 116-3" fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round" />
              </svg>
            </span>{" "}
            have been waiting for.
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.16, ease }}
            className="mt-6 text-lg leading-relaxed text-pine-900/70"
          >
            Alpine Oats packs <strong className="font-semibold text-pine-800">24g of complete protein</strong> and
            slow-release carbs into one clean, three-minute bowl. No added sugar, no fillers —
            just steady energy from first meeting to last rep.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.24, ease }}
            className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center"
          >
            <a
              href="#pricing"
              className="group inline-flex items-center justify-center gap-2 rounded-full bg-pine-800 px-7 py-3.5 text-base font-semibold text-cream-50 shadow-xl shadow-pine-900/25 transition-all duration-300 hover:-translate-y-0.5 hover:bg-pine-700 hover:shadow-2xl hover:shadow-pine-900/30"
            >
              Build my breakfast
              <svg className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M5 12h14M12 5l7 7-7 7" />
              </svg>
            </a>
            <a
              href="#features"
              className="inline-flex items-center justify-center gap-2 rounded-full border border-pine-200 bg-white/70 px-7 py-3.5 text-base font-semibold text-pine-800 backdrop-blur transition-all duration-300 hover:-translate-y-0.5 hover:border-pine-300 hover:bg-white"
            >
              See the science
            </a>
          </motion.div>

          <motion.dl
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.32, ease }}
            className="mt-10 grid max-w-md grid-cols-3 divide-x divide-pine-100 rounded-2xl border border-pine-100 bg-white/60 py-4 backdrop-blur"
          >
            {stats.map((s) => (
              <div key={s.label} className="px-4 text-center sm:px-5">
                <dt className="sr-only">{s.label}</dt>
                <dd className="font-display text-2xl font-semibold text-pine-800 sm:text-3xl">{s.value}</dd>
                <dd className="mt-0.5 text-[11px] font-medium uppercase tracking-wide text-pine-900/50 sm:text-xs">{s.label}</dd>
              </div>
            ))}
          </motion.dl>
        </div>

        {/* Visual */}
        <motion.div
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.2, ease }}
          className="relative mx-auto w-full max-w-lg lg:max-w-none"
        >
          <div className="relative aspect-[4/4.4] overflow-hidden rounded-[2.5rem] shadow-2xl shadow-pine-900/25 ring-1 ring-pine-900/10">
            <img
              src="/images/hero-bowl.png"
              alt="Bowl of Alpine Oats topped with blueberries, banana, almonds and honey"
              className="h-full w-full object-cover"
              loading="eager"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-pine-950/25 via-transparent to-transparent" aria-hidden="true" />
          </div>

          {/* Floating glass cards */}
          <div className="glass animate-float-slow absolute -left-3 top-10 rounded-2xl px-4 py-3 shadow-lg shadow-pine-900/10 sm:-left-8">
            <p className="text-[11px] font-semibold uppercase tracking-wide text-pine-900/50">Per serving</p>
            <p className="font-display text-2xl font-semibold text-pine-800">24g protein</p>
            <div className="mt-1.5 h-1.5 w-28 overflow-hidden rounded-full bg-pine-100">
              <motion.div
                className="h-full rounded-full bg-gradient-to-r from-pine-500 to-honey-500"
                initial={{ width: 0 }}
                animate={{ width: "86%" }}
                transition={{ duration: 1.4, delay: 0.9, ease }}
              />
            </div>
          </div>

          <div className="glass animate-float-slower absolute -bottom-5 right-2 flex items-center gap-3 rounded-2xl px-4 py-3 shadow-lg shadow-pine-900/10 sm:-right-6">
            <div className="flex -space-x-2" aria-hidden="true">
              {["from-pine-400 to-pine-600", "from-honey-400 to-honey-600", "from-pine-300 to-pine-500"].map((g, i) => (
                <span key={i} className={`h-8 w-8 rounded-full bg-gradient-to-br ${g} ring-2 ring-white`} />
              ))}
            </div>
            <div>
              <p className="text-sm font-semibold text-pine-900">42,000+ mornings</p>
              <p className="text-xs text-pine-900/55">fueled every week</p>
            </div>
          </div>

          <div className="glass animate-float-slow absolute right-4 top-6 hidden items-center gap-2 rounded-full px-4 py-2 shadow-lg shadow-pine-900/10 sm:flex" style={{ animationDelay: "1.2s" }}>
            <span className="text-honey-500" aria-hidden="true">★★★★★</span>
            <span className="text-xs font-semibold text-pine-900">4.9 / 5</span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
