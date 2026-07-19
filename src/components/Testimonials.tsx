import { motion } from "framer-motion";
import { SectionHeading, staggerContainer, staggerItem } from "./Reveal";

const testimonials = [
  {
    quote:
      "I've tried every protein oatmeal on the market. Alpine is the only one that doesn't taste like a compromise. 24g of protein and my kids steal it from my bowl.",
    name: "Marcus T.",
    role: "CrossFit coach, Denver",
    initials: "MT",
    gradient: "from-pine-500 to-pine-700",
  },
  {
    quote:
      "As a dietitian, the label is what sold me: real oats, real protein, zero sugar games. As a human, Midnight Cacao is what keeps me subscribed.",
    name: "Dr. Elena Ruiz",
    role: "Registered Dietitian",
    initials: "ER",
    gradient: "from-honey-400 to-honey-600",
  },
  {
    quote:
      "Down 9kg in four months without ever feeling hungry before lunch. The breakfast swap was genuinely the only thing I changed first.",
    name: "Sophie L.",
    role: "Product designer, cutting phase",
    initials: "SL",
    gradient: "from-rose-400 to-rose-600",
  },
  {
    quote:
      "Pre-run fuel that doesn't sit heavy. Steady energy through 20k, no gel needed until the back half. It's become non-negotiable race-week food.",
    name: "James K.",
    role: "Marathoner, 2:48 PB",
    initials: "JK",
    gradient: "from-pine-400 to-pine-600",
  },
  {
    quote:
      "The 3-minute thing is real. I prep it while the coffee brews. My protein target used to be a nightly panic — now it's done by 8am.",
    name: "Aisha B.",
    role: "New mom & powerlifter",
    initials: "AB",
    gradient: "from-honey-500 to-pine-500",
  },
  {
    quote:
      "Switched our whole team's office breakfast to Alpine. Fewer 11am energy dips, fewer pastry runs. Best line item on our wellness budget.",
    name: "Daniel O.",
    role: "Startup founder",
    initials: "DO",
    gradient: "from-pine-600 to-pine-800",
  },
];

function Stars() {
  return (
    <div className="flex gap-0.5 text-honey-500" aria-label="5 out of 5 stars">
      {Array.from({ length: 5 }).map((_, i) => (
        <svg key={i} viewBox="0 0 20 20" className="h-4 w-4" fill="currentColor" aria-hidden="true">
          <path d="M10 1.5l2.6 5.3 5.9.9-4.3 4.1 1 5.8L10 14.9l-5.2 2.7 1-5.8L1.5 7.7l5.9-.9L10 1.5z" />
        </svg>
      ))}
    </div>
  );
}

export default function Testimonials() {
  return (
    <section id="testimonials" className="py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <SectionHeading
          eyebrow="Real mornings"
          title="42,000 breakfasts a week. Here's why."
          copy="Rated 4.9/5 across 6,300+ verified reviews. No paid placements — just people who kept reordering."
        />

        <motion.ul
          variants={staggerContainer}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-80px" }}
          className="mt-16 grid gap-5 sm:grid-cols-2 lg:grid-cols-3"
        >
          {testimonials.map((t) => (
            <motion.li
              key={t.name}
              variants={staggerItem}
              className="flex flex-col rounded-3xl border border-pine-100 bg-white/80 p-7 shadow-sm transition-all duration-300 hover:-translate-y-1.5 hover:shadow-xl hover:shadow-pine-900/8"
            >
              <Stars />
              <blockquote className="mt-4 flex-1 leading-relaxed text-pine-900/75">
                “{t.quote}”
              </blockquote>
              <figcaption className="mt-6 flex items-center gap-3 border-t border-pine-100 pt-5">
                <span
                  className={`flex h-11 w-11 items-center justify-center rounded-full bg-gradient-to-br ${t.gradient} text-sm font-semibold text-white shadow-md`}
                  aria-hidden="true"
                >
                  {t.initials}
                </span>
                <div>
                  <p className="text-sm font-semibold text-pine-950">{t.name}</p>
                  <p className="text-xs text-pine-900/55">{t.role}</p>
                </div>
              </figcaption>
            </motion.li>
          ))}
        </motion.ul>
      </div>
    </section>
  );
}
