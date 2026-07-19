import { Reveal } from "./Reveal";

const outlets = [
  "Men's Health",
  "Women's Fitness",
  "The Morning Post",
  "Runner's Journal",
  "Nutrition Weekly",
  "Strength Lab",
  "Wellness Today",
];

export default function SocialProof() {
  return (
    <section aria-label="As featured in" className="border-y border-pine-100/70 bg-white/50 py-10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <Reveal y={16}>
          <p className="text-center text-xs font-semibold uppercase tracking-[0.22em] text-pine-900/45">
            Loved by athletes, dietitians & 42,000 weekly breakfasts
          </p>
        </Reveal>
        <div className="marquee-mask mt-6 overflow-hidden">
          <div className="animate-marquee flex w-max items-center gap-14">
            {[...outlets, ...outlets].map((name, i) => (
              <span
                key={i}
                className="whitespace-nowrap font-display text-xl font-medium text-pine-900/35 transition-colors duration-300 hover:text-pine-700"
                aria-hidden={i >= outlets.length}
              >
                {name}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
