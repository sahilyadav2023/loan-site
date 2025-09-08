"use client";
import Image from "next/image";
import { motion } from "framer-motion";
import SectionTitle from "./SectionTitle";
import { fadeUp, stagger } from "../lib/anim";

const cities = [
  { city:"Jaipur", rera:"RAJ-PROJ-2024-001", price:"₹2.5L से",
    img:"https://images.unsplash.com/photo-1548013146-72479768bada?q=80&w=1200&auto=format&fit=crop" },
  { city:"Delhi NCR", rera:"DL-PROJ-2024-112", price:"₹3.0L से",
    img:"https://images.unsplash.com/photo-1467269204594-9661b134dd2b?q=80&w=1200&auto=format&fit=crop" },
  { city:"Alwar", rera:"RJ-PROJ-2024-078", price:"₹2.0L से",
    img:"https://images.unsplash.com/photo-1532323544230-7191fd51bc1b?q=80&w=1200&auto=format&fit=crop" },
  { city:"Gurugram", rera:"HR-PROJ-2024-209", price:"₹3.8L से",
    img:"https://images.unsplash.com/photo-1508057198894-247b23fe5ade?q=80&w=1200&auto=format&fit=crop" },
  { city:"Lucknow", rera:"UP-PROJ-2024-045", price:"₹2.4L से",
    img:"https://images.unsplash.com/photo-1477414348463-c0eb7f1359b6?q=80&w=1200&auto=format&fit=crop" },
];

export default function Locations(){
  return (
    <section className="py-12 sm:py-16" id="locations">
      <SectionTitle
        eyebrow="लोकेशन्स"
        title="Choose Your City"
        subtitle="अपना मनपसंद शहर चुनें और उसी जगह प्लॉट बुक करने की जानकारी लें।"
      />
      <motion.div
        className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3"
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, margin: "0px 0px -80px" }}
        variants={stagger}
      >
        {cities.map((c, i) => (
          <motion.article
            key={c.city}
            className="rounded-2xl border border-border bg-white overflow-hidden"
            variants={fadeUp}
            custom={i}
            whileHover={{ y: -4, boxShadow: "0 10px 30px rgba(0,0,0,0.06)" }}
          >
            <div className="relative h-44">
              <Image src={c.img} alt={c.city} fill className="object-cover" sizes="(max-width:768px) 100vw, 33vw" />
            </div>
            <div className="p-4">
              <div className="flex items-center justify-between">
                <h3 className="font-semibold">{c.city}</h3>
                <span className="text-xs rounded-full bg-surface px-2 py-1 border border-border">RERA: {c.rera}</span>
              </div>
              <p className="mt-1 text-muted text-sm">Starting Price: {c.price}</p>
              <a href="#lead" className="btn btn-primary mt-3 h-[40px]">Interest Call</a>
            </div>
          </motion.article>
        ))}
      </motion.div>
    </section>
  );
}
