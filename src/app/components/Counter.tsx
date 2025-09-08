"use client";
import { useEffect, useRef, useState } from "react";
import { motion, useInView, useMotionValue, animate } from "framer-motion";

type Props = {
  from?: number;      // start value
  to: number;         // end value
  duration?: number;  // seconds
  decimals?: number;  // decimal places
  suffix?: string;    // "+", "%", " yrs", etc.
  className?: string;
};

export default function Counter({
  from = 0,
  to,
  duration = 1.2,
  decimals = 0,
  suffix = "",
  className = "",
}: Props) {
  const ref = useRef<HTMLSpanElement | null>(null);
  const inView = useInView(ref, { once: true, margin: "0px 0px -80px" });

  // motion value drives the number
  const mv = useMotionValue(from);

  // local state holds the display string (avoids rendering MotionValue directly)
  const [display, setDisplay] = useState<string>(from.toFixed(decimals));

  // subscribe to motion value changes and update display
  useEffect(() => {
    const unsub = mv.on("change", (v) => setDisplay(v.toFixed(decimals)));
    return () => unsub();
  }, [mv, decimals]);

  // kick off the animation when in view
  useEffect(() => {
    if (!inView) return;
    mv.set(from);
    const controls = animate(mv, to, { duration });
    return () => controls.stop();
  }, [inView, from, to, duration, mv]);

  return (
    <motion.span ref={ref} className={className}>
      {display}{suffix && <span>{suffix}</span>}
    </motion.span>
  );
}
