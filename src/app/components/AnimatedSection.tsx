"use client";
import { motion, useReducedMotion } from "framer-motion";
import { fadeUp, stagger } from "../lib/anim";

export default function AnimatedSection({
  children, className = "", as: Tag = "section", id
}: { children: React.ReactNode; className?: string; as?: any; id?: string; }) {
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
