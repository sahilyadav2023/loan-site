"use client";
import { motion, useReducedMotion } from "framer-motion";
import type { ElementType, ReactNode } from "react";
import { fadeUp, stagger } from "@/app/lib/anim";

type Props = {
  children: ReactNode;
  className?: string;
  as?: ElementType;   // ✅ no 'any'
  id?: string;
};

export default function AnimatedSection({ children, className = "", as: Tag = "section", id }: Props) {
  const prefersReduced = useReducedMotion();
  return (
    <Tag id={id} className={className}>
      <motion.div
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, margin: "0px 0px -80px" }}
        variants={prefersReduced ? undefined : stagger}
      >
        <motion.div custom={0} variants={prefersReduced ? undefined : fadeUp}>
          {children}
        </motion.div>
      </motion.div>
    </Tag>
  );
}
