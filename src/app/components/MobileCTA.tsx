// src/components/MobileCTA.tsx
"use client";
import Link from "next/link";
import { motion } from "framer-motion";

export default function MobileCTA() {
  return (
    <motion.div
      initial={{ y: 80, opacity: 0 }}
      animate={{ y: 0, opacity: 1, transition: { duration: 0.4, ease: "easeOut" } }}
      className="fixed inset-x-0 bottom-0 z-40 md:hidden p-3 pb-[calc(env(safe-area-inset-bottom)+12px)]"
    >
      <div className="mx-auto max-w-md">
        <Link href="/calculator" className="btn btn-primary btn-shimmer w-full h-[48px]">
          कैलकुलेटर खोलें
        </Link>
      </div>
    </motion.div>
  );
}
