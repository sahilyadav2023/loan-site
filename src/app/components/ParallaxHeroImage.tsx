"use client";
import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import Image, { type ImageProps } from "next/image";

type Props = {
  imageProps: Omit<ImageProps, "fill"> & { alt: string }; // alt required
  className?: string;
  strength?: number; // parallax offset in px (negative moves up)
};

export default function ParallaxHeroImage({ imageProps, className = "", strength = -40 }: Props) {
  const ref = useRef<HTMLDivElement | null>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [0, strength]);

  const { alt, ...rest } = imageProps; // ✅ make sure alt is passed

  return (
    <div ref={ref} className={className}>
      <motion.div style={{ y }} className="relative w-full overflow-hidden rounded-2xl border border-border shadow-sm">
        <div className="relative aspect-[4/3] w-full">
          <Image {...rest} alt={alt} fill className="object-cover will-change-transform" />
        </div>
      </motion.div>
    </div>
  );
}
