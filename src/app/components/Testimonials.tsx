"use client";
import Image from "next/image";
import { motion } from "framer-motion";
import SectionTitle from "./SectionTitle";
import { fadeUp, stagger } from "../lib/anim";

const data = [
  { name:"Rohit S.", city:"Jaipur",  quote:"मैंने 5 साल ₹100/day सेव किया — अब registry हो चुकी है। EMI भी आराम से चल रही है।", img:"https://picsum.photos/seed/rohit/200" },
  { name:"Pooja M.", city:"Gurugram", quote:"बिना बड़े loan के घर के सपने की शुरुआत कर पाई। प्रक्रिया साफ़ और सरल लगी।", img:"https://picsum.photos/seed/pooja/200" },
  { name:"Imran K.", city:"Lucknow", quote:"Dashboard पर tracking से भरोसा बना रहा। टीम ने हर स्टेप समझाया।", img:"https://picsum.photos/seed/imran/200" },
];

export default function Testimonials(){
  return (
    <section className="py-12 sm:py-16 bg-surface" id="testimonials">
      <SectionTitle eyebrow="कस्टमर स्टोरीज़" title="What People Say" />
      <motion.div
        className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3"
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, margin: "0px 0px -80px" }}
        variants={stagger}
      >
        {data.map((t, i) => (
          <motion.figure
            key={t.name}
            className="rounded-2xl border border-border bg-white p-5 will-change-transform"
            variants={fadeUp}
            custom={i}
            whileHover={{ scale: 1.01, transition: { duration: 0.15 } }}
          >
            <div className="flex items-center gap-3">
              <Image src={t.img} alt={t.name} width={48} height={48} className="rounded-full object-cover" />
              <figcaption>
                <div className="font-semibold">{t.name}</div>
                <div className="text-xs text-muted">{t.city}</div>
              </figcaption>
            </div>
            <p className="mt-3 text-sm">{t.quote}</p>
          </motion.figure>
        ))}
      </motion.div>
    </section>
  );
}
