import { useState } from "react";
import { Reveal } from "./Reveal";

export default function Cta() {
  const [email, setEmail] = useState("");
  const [done, setDone] = useState(false);

  return (
    <section id="cta" className="relative overflow-hidden bg-pine-950 py-24 sm:py-32">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="absolute left-1/2 top-[-30%] h-[30rem] w-[50rem] -translate-x-1/2 rounded-full bg-pine-700/40 blur-3xl" />
        <div className="absolute bottom-[-30%] right-[-10%] h-[24rem] w-[24rem] rounded-full bg-honey-500/15 blur-3xl" />
      </div>

      <div className="relative mx-auto grid max-w-6xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-[1.1fr_0.9fr]">
        <Reveal>
          <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-honey-300 ring-1 ring-white/15">
            Your first bowl awaits
          </span>
          <h2 className="mt-5 font-display text-4xl leading-[1.06] tracking-tight text-cream-50 text-balance sm:text-5xl lg:text-6xl">
            Tomorrow morning could be the start of{" "}
            <span className="bg-gradient-to-r from-honey-300 to-honey-500 bg-clip-text text-transparent">
              your best habit.
            </span>
          </h2>
          <p className="mt-5 max-w-lg text-lg leading-relaxed text-cream-200/75">
            Join 42,000 weekly breakfasts. Get 15% off your first box, our 12-recipe topping
            guide, and a 30-morning guarantee — because we know one bowl is all it takes.
          </p>

          {done ? (
            <div className="glass-dark mt-8 inline-flex items-center gap-3 rounded-2xl px-6 py-4">
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-honey-400 text-pine-950" aria-hidden="true">
                <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M20 6L9 17l-5-5" />
                </svg>
              </span>
              <div>
                <p className="font-semibold text-cream-50">You're in — check your inbox.</p>
                <p className="text-sm text-cream-200/70">Your 15% code is on its way.</p>
              </div>
            </div>
          ) : (
            <form
              className="mt-8 flex max-w-md flex-col gap-3 sm:flex-row"
              onSubmit={(e) => {
                e.preventDefault();
                if (email.trim()) setDone(true);
              }}
            >
              <label htmlFor="cta-email" className="sr-only">
                Email address
              </label>
              <input
                id="cta-email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                className="w-full flex-1 rounded-full border border-white/15 bg-white/10 px-6 py-3.5 text-cream-50 placeholder:text-cream-200/40 backdrop-blur transition-colors focus:border-honey-400 focus:outline-none focus:ring-2 focus:ring-honey-400/40"
              />
              <button
                type="submit"
                className="group inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-honey-400 to-honey-500 px-7 py-3.5 text-sm font-bold text-pine-950 shadow-xl shadow-honey-500/25 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-2xl"
              >
                Claim 15% off
                <svg className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M5 12h14M12 5l7 7-7 7" />
                </svg>
              </button>
            </form>
          )}
          <p className="mt-4 text-xs text-cream-200/50">
            No spam, ever. One good email a month, unsubscribe anytime.
          </p>
        </Reveal>

        <Reveal delay={0.15} className="relative mx-auto w-full max-w-sm">
          <div className="relative overflow-hidden rounded-[2.5rem] shadow-2xl shadow-black/40 ring-1 ring-white/10">
            <img
              src="/images/product-pack.png"
              alt="Alpine Oats protein oats pouch on a stone pedestal"
              className="aspect-[4/4.8] w-full object-cover"
              loading="lazy"
            />
          </div>
          <div className="glass animate-float-slow absolute -left-4 bottom-10 rounded-2xl px-4 py-3 shadow-xl sm:-left-8">
            <p className="text-[11px] font-semibold uppercase tracking-wide text-pine-900/50">First box</p>
            <p className="font-display text-xl font-semibold text-pine-900">15% off · code ALPINE15</p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
