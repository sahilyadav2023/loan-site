// src/app/page.tsx
import Image from "next/image";
import Link from "next/link";

import Container from "./components/Container";
import MobileCTA from "./components/MobileCTA";
import HowItWorks from "./components/HowItWorks";
import WhyChooseUs from "./components/WhyChooseUs";
import Locations from "./components/Locations";
import Testimonials from "./components/Testimonials";
import LeadForm from "./components/LeadForm";
import AnimatedSection from "./components/AnimatedSection";
import Counter from "./components/Counter";
import ParallaxHeroImage from "./components/ParallaxHeroImage";

export default function HomePage() {
  return (
    <main className="pb-safe">
      {/* HERO (animated + parallax) */}
      <section className="relative overflow-hidden bg-surface">
        <div className="pointer-events-none absolute inset-0 gradient-blob" />
        <Container>
          <div className="relative grid items-center gap-6 py-10 sm:py-14 md:grid-cols-2">
            {/* Text */}
            <AnimatedSection as="div">
              <p className="text-primary font-semibold tracking-wide">छोटी बचत से बड़ा सपना</p>
              <h1 className="mt-2 text-3xl sm:text-4xl font-bold leading-tight">
                घर का सपना अब होगा आसान –{" "}
                <span className="whitespace-nowrap">रोज़ाना ₹50 से शुरुआत</span>
              </h1>
              <p className="mt-3 text-base sm:text-lg text-muted">
                4–5 साल की बचत और हमारी Loan Support जानकारी के साथ रजिस्टर्ड प्लॉट की ओर पहला कदम।
              </p>
              <div className="mt-5 flex flex-col gap-3 sm:flex-row">
                <Link href="/calculator" className="btn btn-primary btn-shimmer h-[46px]">
                  Calculate My Plan
                </Link>
                <Link href="#lead" className="btn border border-border h-[46px]">
                  Start Saving Info
                </Link>
              </div>

              {/* tiny stats with animated counters */}
              <div className="mt-6 grid grid-cols-3 gap-2 sm:max-w-md">
                <div className="rounded-xl border border-border bg-white p-3 text-center">
                  <div className="text-xl font-bold text-text">
                    <Counter to={25} suffix="+" />
                  </div>
                  <div className="text-xs text-muted">Active Projects</div>
                </div>
                <div className="rounded-xl border border-border bg-white p-3 text-center">
                  <div className="text-xl font-bold text-text">
                    <Counter to={5} suffix=" yrs" />
                  </div>
                  <div className="text-xs text-muted">Typical Plan</div>
                </div>
                <div className="rounded-xl border border-border bg-white p-3 text-center">
                  <div className="text-xl font-bold text-text">
                    <Counter to={100} suffix="%" />
                  </div>
                  <div className="text-xs text-muted">Legal Registry</div>
                </div>
              </div>
            </AnimatedSection>

            {/* Parallax Image */}
            <AnimatedSection as="div">
              <ParallaxHeroImage
                strength={-40}
                imageProps={{
                  src: "/hero.jpeg", // ensure this exists in /public (or change filename)
                  alt: "Family planning their plot",
                  priority: true,
                  sizes: "(max-width: 768px) 100vw, 50vw",
                }}
              />
            </AnimatedSection>
          </div>
        </Container>
      </section>

      {/* CONTENT SECTIONS */}
      <HowItWorks />
      <WhyChooseUs />
      <Locations />
      <Testimonials />

      {/* Lead form block */}
      <section className="py-12 sm:py-16 bg-surface">
        <div className="mx-auto max-w-2xl text-center mb-6">
          <h2 className="text-2xl sm:text-3xl font-bold">आज की छोटी बचत – कल का अपना घर</h2>
          <p className="text-muted mt-1">अपनी जानकारी भरें — Advisor आपसे जल्द संपर्क करेगा।</p>
        </div>
        <LeadForm />
      </section>

      {/* Sticky bottom CTA (phones only) */}
      <MobileCTA />
    </main>
  );
}
