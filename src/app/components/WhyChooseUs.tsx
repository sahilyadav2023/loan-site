import SectionTitle from "./SectionTitle";
import { CheckCircle } from "lucide-react";

const benefits = [
  "EMI या बैंक loan का झंझट नहीं",
  "4–5 साल बाद तुरंत Plot Registry जानकारी",
  "मनपसंद लोकेशन का चुनाव",
  "Safe & Transparent Investment",
  "Dashboard पर Live Tracking",
  "आसान Loan Facility (नाममात्र ब्याज)",
];

export default function WhyChooseUs(){
  return (
    <section className="py-12 sm:py-16 bg-surface">
      <SectionTitle eyebrow="क्यों चुनें" title="Why Choose Us" />
      <ul className="mx-auto mt-6 max-w-3xl grid gap-3 sm:grid-cols-2">
        {benefits.map(b => (
          <li key={b} className="flex items-start gap-3 rounded-2xl border border-border bg-white p-4">
            <CheckCircle className="mt-0.5 text-primary" />
            <p className="text-sm sm:text-base">{b}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
