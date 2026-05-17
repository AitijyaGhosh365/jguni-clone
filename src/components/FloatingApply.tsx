"use client";

import { useEffect, useState } from "react";
import { ArrowUpRight } from "lucide-react";

export default function FloatingApply() {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 600);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <a
      href="#cta"
      aria-label="Apply for admission"
      className={`fixed right-4 lg:right-6 bottom-6 z-40 group transition-all duration-500 ${
        show
          ? "opacity-100 translate-y-0 pointer-events-auto"
          : "opacity-0 translate-y-4 pointer-events-none"
      }`}
    >
      <span className="absolute inset-0 rounded-full bg-coral animate-ping opacity-30" />
      <span className="relative inline-flex items-center gap-2 rounded-full bg-coral text-bone pl-5 pr-2 py-2 shadow-[0_18px_40px_-16px_rgba(239,78,58,0.7)] hover:bg-ink transition-colors">
        <span className="font-mono uppercase text-[11px] tracking-[0.18em]">
          Apply · 2026
        </span>
        <span className="grid h-9 w-9 place-items-center rounded-full bg-bone text-coral group-hover:rotate-45 transition-transform duration-500">
          <ArrowUpRight className="h-4 w-4" />
        </span>
      </span>
    </a>
  );
}
