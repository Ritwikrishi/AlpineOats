import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { SectionHeading, Reveal } from "./Reveal";

const faqs = [
  {
    q: "How does Alpine Oats hit 24g of protein?",
    a: "Each serving combines naturally protein-rich whole oats with ultra-filtered whey isolate and a touch of oat protein concentrate. The result is a complete amino acid profile with a genuinely creamy texture — none of the grittiness you get from cheaper blends. A plant-based version using pea + oat protein is available in every flavor.",
  },
  {
    q: "Is there really zero added sugar?",
    a: "Really. Sweetness comes from freeze-dried fruit, Ceylon cinnamon, cacao, and a small amount of monk fruit extract. Total sugar per bowl is 3–5g, all naturally occurring from fruit and oats, with no sugar alcohols and no artificial sweeteners.",
  },
  {
    q: "Will it keep me full until lunch?",
    a: "That's the whole design. The combination of 24g protein and 6g+ of beta-glucan fiber slows gastric emptying and steadies blood sugar. In our 30-day customer survey, 87% reported no longer needing their usual mid-morning snack by week two.",
  },
  {
    q: "How do I prepare it?",
    a: "Three ways: microwave with milk or water for 90 seconds, simmer on the stove for 3 minutes, or mix with milk the night before for overnight oats. Every box includes our topping guide with 12 macro-friendly combinations.",
  },
  {
    q: "Is it suitable for weight loss and muscle gain?",
    a: "Yes to both — it's about context. At roughly 380 calories with 24g protein per bowl, it fits cleanly into a cutting plan while protecting lean mass, and it's easy to scale up with toppings, nut butter, or an extra half-serving on training days.",
  },
  {
    q: "What if I don't love it?",
    a: "Then breakfast is on us. Try Alpine Oats for up to 30 mornings; if it isn't the best breakfast upgrade you've made, email us and we'll refund your first order in full — no return shipping, no forms, no hard feelings.",
  },
];

function FaqItem({ q, a, open, onToggle, id }: { q: string; a: string; open: boolean; onToggle: () => void; id: string }) {
  return (
    <div className="overflow-hidden rounded-2xl border border-pine-100 bg-white/80 transition-all duration-300 hover:border-pine-200">
      <button
        onClick={onToggle}
        aria-expanded={open}
        aria-controls={id}
        className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left"
      >
        <span className="font-display text-lg font-semibold text-pine-950">{q}</span>
        <motion.span
          animate={{ rotate: open ? 45 : 0 }}
          transition={{ duration: 0.25 }}
          className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full transition-colors duration-300 ${
            open ? "bg-pine-800 text-cream-50" : "bg-pine-50 text-pine-700"
          }`}
          aria-hidden="true"
        >
          <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round">
            <path d="M12 5v14M5 12h14" />
          </svg>
        </motion.span>
      </button>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            id={id}
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
          >
            <p className="px-6 pb-6 leading-relaxed text-pine-900/70">{a}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function Faq() {
  const [open, setOpen] = useState(0);

  return (
    <section id="faq" className="py-24 sm:py-32">
      <div className="mx-auto max-w-3xl px-4 sm:px-6">
        <SectionHeading
          eyebrow="Questions, answered"
          title="Everything you'd want to know before your first bowl."
        />
        <Reveal delay={0.1} className="mt-12 space-y-3">
          {faqs.map((f, i) => (
            <FaqItem
              key={f.q}
              {...f}
              id={`faq-panel-${i}`}
              open={open === i}
              onToggle={() => setOpen(open === i ? -1 : i)}
            />
          ))}
        </Reveal>
        <Reveal delay={0.15} className="mt-10 text-center">
          <p className="text-pine-900/60">
            Still curious?{" "}
            <a href="mailto:hello@alpineoats.com" className="font-semibold text-pine-700 underline decoration-honey-400 decoration-2 underline-offset-4 transition-colors hover:text-pine-600">
              hello@alpineoats.com
            </a>{" "}
            — real humans, replies within a day.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
