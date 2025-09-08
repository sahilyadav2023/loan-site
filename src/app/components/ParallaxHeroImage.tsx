"use client";
import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import Image, { ImageProps } from "next/image";

type Props = {
  imageProps: Omit<ImageProps, "fill"> & { fill?: never }; // we'll fix sizing
  className?: string;
  strength?: number; // pixels to move at full scroll (default -40px)
};

// Use a wrapper with a measured target so parallax is stable on phones.
export default function ParallaxHeroImage({ imageProps, className = "", strength = -40 }: Props) {
  const ref = useRef<HTMLDivElement | null>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [0, strength]);

  return (
    <div ref={ref} className={className}>
      <motion.div style={{ y }} className="relative w-full overflow-hidden rounded-2xl border border-border shadow-sm">
        <div className="relative aspect-[4/3] w-full">
          <Image {...imageProps} fill className="object-cover will-change-transform" />
        </div>
      </motion.div>
    </div>
  );
}
