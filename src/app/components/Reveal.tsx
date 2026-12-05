"use client";
import { motion, useReducedMotion } from "framer-motion";
import type { ReactNode } from "react";

/** One easing curve for the whole site so every movement feels related. */
export const EASE = [0.22, 1, 0.36, 1] as const;

type Props = {
  as?: "div" | "li" | "section";
  delay?: number;
  y?: number;
  className?: string;
  children: ReactNode;
};

/** Fades and lifts its children into place once, the first time they scroll into view. */
export default function Reveal({ as = "div", delay = 0, y = 20, className, children }: Props) {
  const reduce = useReducedMotion();
  const Comp = motion[as] as typeof motion.div;
  return (
    <Comp
      data-reveal
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15, margin: "0px 0px -40px 0px" }}
      transition={{ duration: reduce ? 0.01 : 0.6, delay: reduce ? 0 : delay, ease: EASE }}
    >
      {children}
    </Comp>
  );
}
