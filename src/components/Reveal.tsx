import { motion, useReducedMotion, type Variants } from "framer-motion";
import type { ReactNode } from "react";

type RevealProps = {
  children: ReactNode;
  delay?: number;
  y?: number;
  className?: string;
  once?: boolean;
};

export function Reveal({ children, delay = 0, y = 28, className, once = true }: RevealProps) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: reduce ? 0 : y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once, margin: "-80px" }}
      transition={{ duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}

export const staggerContainer: Variants = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.1, delayChildren: 0.1 },
  },
};

export const staggerItem: Variants = {
  hidden: { opacity: 0, y: 26 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.65, ease: [0.22, 1, 0.36, 1] },
  },
};

export function SectionHeading({
  eyebrow,
  title,
  copy,
  dark = false,
  align = "center",
}: {
  eyebrow: string;
  title: ReactNode;
  copy?: string;
  dark?: boolean;
  align?: "center" | "left";
}) {
  return (
    <Reveal
      className={
        align === "center"
          ? "mx-auto max-w-2xl text-center"
          : "max-w-2xl text-left"
      }
    >
      <span
        className={`inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.18em] ${
          dark
            ? "bg-white/10 text-honey-300 ring-1 ring-white/15"
            : "bg-pine-50 text-pine-600 ring-1 ring-pine-100"
        }`}
      >
        {eyebrow}
      </span>
      <h2
        className={`mt-5 font-display text-4xl leading-[1.08] tracking-tight text-balance sm:text-5xl ${
          dark ? "text-cream-50" : "text-pine-950"
        }`}
      >
        {title}
      </h2>
      {copy && (
        <p
          className={`mt-5 text-lg leading-relaxed ${
            dark ? "text-cream-200/80" : "text-pine-900/65"
          }`}
        >
          {copy}
        </p>
      )}
    </Reveal>
  );
}
