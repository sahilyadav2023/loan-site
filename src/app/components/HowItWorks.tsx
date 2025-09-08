"use client";
import { motion } from "framer-motion";
import SectionTitle from "./SectionTitle";
import { fadeUp, stagger } from "../lib/anim";

const steps = [
  { n:"01", title:"Investment शुरू करें", text:"₹50/₹100/₹200/₹500 per day (या monthly plan)।",
    img:"https://images.unsplash.com/photo-1526304640581-d334cdbbf45e?q=80&w=1200&auto=format&fit=crop" },
  { n:"02", title:"4–5 साल तक सेविंग", text:"जमा हुई राशि और प्रगति dashboard पर live दिखेगी।",
    img:"https://images.unsplash.com/photo-1523246198646-85d1f56b9163?q=80&w=1200&auto=format&fit=crop" },
  { n:"03", title:"Loan Support + Registry", text:"कम राशि के लिए नाममात्र ब्याज पर जानकारी और registry-ready प्लॉट।",
    img:"https://images.unsplash.com/photo-1560185008-b033106af2fb?q=80&w=1200&auto=format&fit=crop" },
  { n:"04", title:"Ownership + EMI info", text:"प्लॉट का मालिकाना और छोटी EMI का अनुमान।",
    img:"https://images.unsplash.com/photo-1502005229762-cf1b2da7c52f?q=80&w=1200&auto=format&fit=crop" },
];

export default function HowItWorks(){
  return (
    <section className="py-12 sm:py-16">
      <SectionTitle
        id="plans"
        eyebrow="कैसे काम करता है"
        title="Simple 4-Step Journey"
        subtitle="छोटी बचत से अपने नाम की ज़मीन तक — बिल्कुल पारदर्शी प्रक्रिया।"
      />
      <motion.div
        className="mt-8 grid gap-4 sm:gap-6 sm:grid-cols-2 lg:grid-cols-4"
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, margin: "0px 0px -80px" }}
        variants={stagger}
      >
        {steps.map((s, i) => (
          <motion.article
            key={s.n}
            className="rounded-2xl border border-border bg-white overflow-hidden will-change-transform"
            variants={fadeUp}
            custom={i}
            whileHover={{ y: -4, scale: 1.01, transition: { duration: 0.2 } }}
          >
            <div
              className="h-32 sm:h-36 w-full"
              style={{ backgroundImage: `url(${s.img})`, backgroundSize: "cover", backgroundPosition: "center" }}
            />
            <div className="p-4">
              <div className="text-primary font-semibold">{s.n}</div>
              <h3 className="mt-1 font-semibold">{s.title}</h3>
              <p className="mt-1 text-sm text-muted">{s.text}</p>
            </div>
          </motion.article>
        ))}
      </motion.div>
    </section>
  );
}
