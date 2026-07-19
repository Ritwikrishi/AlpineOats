import { motion } from "framer-motion";
import { Reveal, SectionHeading, staggerContainer, staggerItem } from "./Reveal";

const benefits = [
  {
    num: "01",
    title: "Hit your protein target before 9am",
    copy: "Most people under-eat protein at breakfast and over-eat it at dinner. Front-loading 24g in the morning improves satiety, preserves lean muscle, and makes the rest of your day's macros almost effortless.",
  },
  {
    num: "02",
    title: "Stay full until lunch — actually",
    copy: "The protein + beta-glucan fiber combination slows digestion and blunts hunger hormones. In our 30-day customer study, 87% reported skipping their usual mid-morning snack entirely.",
  },
  {
    num: "03",
    title: "Train harder, recover faster",
    copy: "Whether you lift at 6am or run at 6pm, slow-release carbs top up glycogen while complete protein kickstarts muscle repair. One bowl, both jobs done.",
  },
  {
    num: "04",
    title: "A habit that builds itself",
    copy: "Three minutes, one pan or one microwave, zero decisions. When the healthy choice is also the easy choice, consistency stops being a battle.",
  },
];

export default function Benefits() {
  return (
    <section id="benefits" className="relative overflow-hidden bg-pine-950 py-24 sm:py-32">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="absolute left-[-10%] top-[-10%] h-[30rem] w-[30rem] rounded-full bg-pine-700/30 blur-3xl" />
        <div className="absolute bottom-[-15%] right-[-5%] h-[26rem] w-[26rem] rounded-full bg-honey-500/10 blur-3xl" />
        <div
          className="absolute inset-0 opacity-[0.04]"
          style={{
            backgroundImage:
              "radial-gradient(circle at 1px 1px, white 1px, transparent 0)",
            backgroundSize: "28px 28px",
          }}
        />
      </div>

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6">
        <SectionHeading
          dark
          eyebrow="Daily benefits"
          title={
            <>
              Small bowl.{" "}
              <span className="bg-gradient-to-r from-honey-300 to-honey-500 bg-clip-text text-transparent">
                Compounding returns.
              </span>
            </>
          }
          copy="Breakfast is the most repeated meal of your life. Upgrade it once, and the benefits stack every single morning."
        />

        <div className="mt-16 grid items-center gap-12 lg:grid-cols-2">
          <motion.ol
            variants={staggerContainer}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: "-80px" }}
            className="space-y-4"
          >
            {benefits.map((b) => (
              <motion.li
                key={b.num}
                variants={staggerItem}
                className="glass-dark group rounded-3xl p-6 transition-all duration-300 hover:-translate-y-1 hover:bg-white/10 sm:p-7"
              >
                <div className="flex gap-5">
                  <span className="font-display text-2xl font-semibold text-honey-400/80 transition-colors group-hover:text-honey-300">
                    {b.num}
                  </span>
                  <div>
                    <h3 className="font-display text-xl font-semibold text-cream-50">{b.title}</h3>
                    <p className="mt-2 leading-relaxed text-cream-200/70">{b.copy}</p>
                  </div>
                </div>
              </motion.li>
            ))}
          </motion.ol>

          <Reveal delay={0.15} className="relative">
            <div className="relative overflow-hidden rounded-[2.5rem] shadow-2xl shadow-black/40 ring-1 ring-white/10">
              <img
                src="/images/lifestyle.png"
                alt="Athletic woman enjoying a bowl of Alpine Oats in a sunlit kitchen after a workout"
                className="aspect-[4/4.6] w-full object-cover"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-pine-950/50 via-transparent to-transparent" aria-hidden="true" />
              <div className="glass absolute bottom-5 left-5 right-5 rounded-2xl px-5 py-4">
                <p className="text-sm font-semibold text-pine-950">"I stopped thinking about breakfast. It just works."</p>
                <p className="mt-1 text-xs text-pine-900/60">— Priya M., marathoner & Alpine member since 2024</p>
              </div>
            </div>
            <div className="glass-dark animate-float-slow absolute -right-3 top-8 rounded-2xl px-5 py-3.5 shadow-xl sm:-right-6">
              <p className="font-display text-2xl font-semibold text-honey-300">87%</p>
              <p className="text-xs text-cream-200/70">skip the mid-morning snack</p>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
