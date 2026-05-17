"use client";

import { useEffect, useState } from "react";
import { Phone, Mail, MapPin, Instagram, Linkedin, Youtube, Twitter } from "lucide-react";

export default function TopBar() {
  const [hide, setHide] = useState(false);
  useEffect(() => {
    const onScroll = () => setHide(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div
      className={`hidden md:block fixed inset-x-0 top-0 z-[60] bg-ink text-bone/90 transition-transform duration-500 ${
        hide ? "-translate-y-full" : "translate-y-0"
      }`}
    >
      <div className="mx-auto max-w-[1400px] container-pad py-2 flex items-center justify-between text-[11px] tracking-[0.14em] uppercase font-mono">
        <div className="flex items-center gap-6">
          <a href="tel:+917900000000" className="flex items-center gap-2 hover:text-saffron transition-colors">
            <Phone className="h-3 w-3" /> +91 79 0000 0000
          </a>
          <a href="mailto:admissions@jguni.in" className="flex items-center gap-2 hover:text-saffron transition-colors">
            <Mail className="h-3 w-3" /> admissions@jguni.in
          </a>
          <span className="hidden lg:flex items-center gap-2 text-bone/55">
            <MapPin className="h-3 w-3" /> Vasna–Bhayli Rd, Ahmedabad 380007
          </span>
        </div>
        <div className="flex items-center gap-1">
          <span className="text-bone/45 mr-2">Follow</span>
          {[Instagram, Linkedin, Youtube, Twitter].map((Icon, i) => (
            <a key={i} href="#" aria-label="Social" className="grid h-7 w-7 place-items-center rounded-full hover:bg-saffron hover:text-ink transition-colors">
              <Icon className="h-3 w-3" />
            </a>
          ))}
        </div>
      </div>
    </div>
  );
}
