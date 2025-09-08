// components/Header.tsx
"use client";
import { useState } from "react";
import Link from "next/link";
import { Menu } from "lucide-react";
import Container from "./Container";

export default function Header() {
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-50 bg-white/90 backdrop-blur border-b border-border">
      <Container>
        <div className="flex h-14 items-center justify-between">
          <Link href="/" className="font-semibold text-lg">छोटी बचत, बड़ा सपना</Link>
          <div className="hidden md:flex items-center gap-6 text-sm text-muted">
            <Link href="#plans">Plans</Link>
            <Link href="/calculator">Calculator</Link>
            <Link href="#locations">Locations</Link>
            <Link href="#testimonials">Testimonials</Link>
            <Link href="#contact">Contact</Link>
            <Link href="#lead" className="btn btn-primary">आज ही जुड़ें</Link>
          </div>
          <button className="md:hidden p-2" aria-label="Open menu" onClick={()=>setOpen(!open)}>
            <Menu />
          </button>
        </div>
        {open && (
          <nav className="md:hidden pb-3 animate-in slide-in-from-top-2">
            <ul className="flex flex-col gap-2 text-sm">
              {[
                ["Plans","#plans"],
                ["Calculator","/calculator"],
                ["Locations","#locations"],
                ["Testimonials","#testimonials"],
                ["Contact","#contact"],
              ].map(([t,h])=>(
                <li key={t}><Link href={h} onClick={()=>setOpen(false)} className="block rounded-lg px-3 py-2 hover:bg-surface">{t}</Link></li>
              ))}
              <li><Link href="#lead" onClick={()=>setOpen(false)} className="btn btn-primary w-full text-center">आज ही जुड़ें</Link></li>
            </ul>
          </nav>
        )}
      </Container>
    </header>
  );
}
