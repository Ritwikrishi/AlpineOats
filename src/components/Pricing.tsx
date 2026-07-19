import { useState } from "react";
import { motion } from "framer-motion";
import { SectionHeading, staggerContainer, staggerItem } from "./Reveal";

type Plan = {
  name: string;
  tagline: string;
  monthly: number;
  oneTime: number;
  perBowlMonthly: string;
  perBowlOnce: string;
  servings: string;
  features: string[];
  featured?: boolean;
  cta: string;
};

const plans: Plan[] = [
  {
    name: "Starter Box",
    tagline: "Try all three flavors",
    monthly: 29,
    oneTime: 34,
    perBowlMonthly: "$2.07",
    perBowlOnce: "$2.43",
    servings: "14 servings",
    features: [
      "All 3 flavors included",
      "24g protein per bowl",
      "Free recipe & topping guide",
      "Ships in 48 hours",
    ],
    cta: "Start with the Starter",
  },
  {
    name: "Daily Ritual",
    tagline: "One bowl, every morning",
    monthly: 54,
    oneTime: 64,
    perBowlMonthly: "$1.80",
    perBowlOnce: "$2.13",
    servings: "30 servings",
    features: [
      "Choose your flavor mix",
      "Free insulated scoop + shaker",
      "Early access to new flavors",
      "Pause or cancel anytime",
      "Free carbon-neutral shipping",
    ],
    featured: true,
    cta: "Make it a ritual",
  },
  {
    name: "Household",
    tagline: "For teams & families",
    monthly: 96,
    oneTime: 112,
    perBowlMonthly: "$1.60",
    perBowlOnce: "$1.87",
    servings: "60 servings",
    features: [
      "Everything in Daily Ritual",
      "Best per-bowl price",
      "Quarterly nutrition check-in",
      "Priority support",
    ],
    cta: "Fuel the household",
  },
];

export default function Pricing() {
  const [subscribe, setSubscribe] = useState(true);

  return (
    <section id="pricing" className="relative overflow-hidden bg-white py-24 sm:py-32">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="absolute left-1/2 top-[-20%] h-[28rem] w-[44rem] -translate-x-1/2 rounded-full bg-pine-50 blur-3xl" />
      </div>

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6">
        <SectionHeading
          eyebrow="Simple pricing"
          title="Cheaper than your coffee order. Better for your goals."
          copy="Every plan ships fresh-milled, includes the full 24g protein blend, and is backed by our 30-morning money-back guarantee."
        />

        {/* Toggle */}
        <div className="mt-10 flex justify-center">
          <div className="glass inline-flex items-center gap-1 rounded-full p-1.5 shadow-sm" role="group" aria-label="Billing frequency">
            <button
              onClick={() => setSubscribe(true)}
              aria-pressed={subscribe}
              className={`relative rounded-full px-5 py-2.5 text-sm font-semibold transition-colors duration-300 ${
                subscribe ? "text-cream-50" : "text-pine-800 hover:text-pine-600"
              }`}
            >
              {subscribe && (
                <motion.span
                  layoutId="billing-pill"
                  className="absolute inset-0 rounded-full bg-pine-800 shadow-md"
                  transition={{ type: "spring", stiffness: 400, damping: 32 }}
                />
              )}
              <span className="relative">
                Subscribe <span className="ml-1 rounded-full bg-honey-400/90 px-2 py-0.5 text-[10px] font-bold text-pine-950">SAVE 15%</span>
              </span>
            </button>
            <button
              onClick={() => setSubscribe(false)}
              aria-pressed={!subscribe}
              className={`relative rounded-full px-5 py-2.5 text-sm font-semibold transition-colors duration-300 ${
                !subscribe ? "text-cream-50" : "text-pine-800 hover:text-pine-600"
              }`}
            >
              {!subscribe && (
                <motion.span
                  layoutId="billing-pill"
                  className="absolute inset-0 rounded-full bg-pine-800 shadow-md"
                  transition={{ type: "spring", stiffness: 400, damping: 32 }}
                />
              )}
              <span className="relative">One-time</span>
            </button>
          </div>
        </div>

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-60px" }}
          className="mt-12 grid items-stretch gap-6 lg:grid-cols-3"
        >
          {plans.map((p) => (
            <motion.div
              key={p.name}
              variants={staggerItem}
              className={`relative flex flex-col rounded-[2rem] p-8 transition-all duration-300 hover:-translate-y-1.5 ${
                p.featured
                  ? "bg-pine-900 text-cream-50 shadow-2xl shadow-pine-900/35 ring-1 ring-pine-700 lg:scale-[1.04]"
                  : "border border-pine-100 bg-white/80 shadow-sm hover:shadow-xl hover:shadow-pine-900/8"
              }`}
            >
              {p.featured && (
                <span className="absolute -top-3.5 left-1/2 -translate-x-1/2 rounded-full bg-gradient-to-r from-honey-400 to-honey-500 px-4 py-1.5 text-xs font-bold uppercase tracking-wide text-pine-950 shadow-lg">
                  Most popular
                </span>
              )}
              <h3 className={`font-display text-2xl font-semibold ${p.featured ? "text-cream-50" : "text-pine-950"}`}>
                {p.name}
              </h3>
              <p className={`mt-1 text-sm ${p.featured ? "text-cream-200/70" : "text-pine-900/55"}`}>{p.tagline}</p>

              <div className="mt-6 flex items-end gap-2">
                <span className={`font-display text-5xl font-semibold tracking-tight ${p.featured ? "text-cream-50" : "text-pine-950"}`}>
                  ${subscribe ? p.monthly : p.oneTime}
                </span>
                <span className={`pb-1.5 text-sm ${p.featured ? "text-cream-200/70" : "text-pine-900/55"}`}>
                  {subscribe ? "/month" : "one-time"}
                </span>
              </div>
              <p className={`mt-1.5 text-sm font-medium ${p.featured ? "text-honey-300" : "text-pine-600"}`}>
                {p.servings} · {subscribe ? p.perBowlMonthly : p.perBowlOnce} per bowl
              </p>

              <ul className="mt-7 flex-1 space-y-3">
                {p.features.map((f) => (
                  <li key={f} className="flex items-start gap-3 text-sm">
                    <svg
                      viewBox="0 0 24 24"
                      className={`mt-0.5 h-4.5 w-4.5 shrink-0 ${p.featured ? "text-honey-400" : "text-pine-500"}`}
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.4"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <path d="M20 6L9 17l-5-5" />
                    </svg>
                    <span className={p.featured ? "text-cream-100/85" : "text-pine-900/70"}>{f}</span>
                  </li>
                ))}
              </ul>

              <a
                href="#cta"
                className={`group mt-8 inline-flex items-center justify-center gap-2 rounded-full px-6 py-3.5 text-sm font-semibold transition-all duration-300 hover:-translate-y-0.5 ${
                  p.featured
                    ? "bg-gradient-to-r from-honey-400 to-honey-500 text-pine-950 shadow-lg shadow-honey-500/25 hover:shadow-xl"
                    : "bg-pine-800 text-cream-50 shadow-lg shadow-pine-900/20 hover:bg-pine-700"
                }`}
              >
                {p.cta}
                <svg className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M5 12h14M12 5l7 7-7 7" />
                </svg>
              </a>
            </motion.div>
          ))}
        </motion.div>

        <p className="mt-10 flex flex-wrap items-center justify-center gap-x-8 gap-y-2 text-center text-sm text-pine-900/55">
          <span className="inline-flex items-center gap-2">
            <svg viewBox="0 0 24 24" className="h-4 w-4 text-pine-500" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M12 22s8-3.5 8-10V5l-8-3-8 3v7c0 6.5 8 10 8 10z" /></svg>
            30-morning money-back guarantee
          </span>
          <span className="inline-flex items-center gap-2">
            <svg viewBox="0 0 24 24" className="h-4 w-4 text-pine-500" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><rect x="1" y="6" width="15" height="12" rx="2" /><path d="M16 10h4l3 3v5h-7" /><circle cx="6" cy="18" r="1.5" /><circle cx="19" cy="18" r="1.5" /></svg>
            Free shipping on subscriptions
          </span>
          <span className="inline-flex items-center gap-2">
            <svg viewBox="0 0 24 24" className="h-4 w-4 text-pine-500" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3.5 2" /></svg>
            Pause or cancel in one click
          </span>
        </p>
      </div>
    </section>
  );
}
