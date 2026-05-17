"use client";

import { useEffect, useRef, useState } from "react";
import {
  Menu,
  X,
  ArrowUpRight,
  Sparkles,
  GraduationCap,
  Users,
  Building2,
  Quote,
  Calendar,
  Phone,
  Mail,
  Instagram,
  Linkedin,
} from "lucide-react";

const links = [
  { label: "Welcome", href: "#welcome", icon: Sparkles, hint: "About JG" },
  { label: "Programs", href: "#programs", icon: GraduationCap, hint: "UG · PG · PhD" },
  { label: "Faculty", href: "#faculty", icon: Users, hint: "40+ educators" },
  { label: "Campus", href: "#campus", icon: Building2, hint: "100 acres" },
  { label: "Voices", href: "#voices", icon: Quote, hint: "Alumni stories" },
  { label: "Visit", href: "#cta", icon: Calendar, hint: "Open Day · Jun 06" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const handleClick = (e: Event) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(e.target as Node)
      ) {
        setOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClick);
    document.addEventListener("touchstart", handleClick);
    return () => {
      document.removeEventListener("mousedown", handleClick);
      document.removeEventListener("touchstart", handleClick);
    };
  }, [open]);

  return (
    <nav
      ref={dropdownRef}
      className={`fixed inset-x-0 z-[100] transition-all duration-500 ${
        scrolled || open
          ? "top-0 bg-bone shadow-[0_8px_30px_-12px_rgba(11,20,38,0.18)] border-b border-ink/5"
          : "top-0 md:top-[36px] bg-bone/95 backdrop-blur-md"
      }`}
    >
      <div className="mx-auto flex max-w-[1400px] items-center justify-between gap-3 container-pad py-3 lg:py-4">
        <a
          href="#top"
          onClick={() => setOpen(false)}
          className="flex items-center gap-2 sm:gap-3 group min-w-0"
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/images/logo.svg"
            alt="JG University"
            className="h-10 sm:h-11 w-auto flex-shrink-0 transition-transform duration-500 group-hover:scale-105"
          />
          <span className="hidden sm:flex flex-col leading-none">
            <span className="font-display text-xl tracking-tight">
              JG University
            </span>
            <span className="text-[10px] uppercase tracking-[0.22em] text-ink/55">
              Est. 1965 · Ahmedabad
            </span>
          </span>
        </a>

        <ul className="hidden lg:flex items-center gap-1 rounded-full border border-ink/10 bg-bone/70 backdrop-blur px-2 py-1">
          {links.map((l) => (
            <li key={l.label}>
              <a
                href={l.href}
                className="block rounded-full px-4 py-2 text-sm text-ink/70 transition-colors hover:bg-ink hover:text-bone"
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>

        <a
          href="#cta"
          className="hidden lg:inline-flex items-center gap-1.5 rounded-full bg-ink px-5 py-2.5 text-sm font-medium text-bone transition-all hover:bg-saffron hover:text-ink hover:-translate-y-0.5"
        >
          Apply 2026
          <ArrowUpRight className="h-4 w-4" />
        </a>

        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            setOpen((v) => !v);
          }}
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          className="mobile-hamburger items-center justify-center h-12 w-12 rounded-full bg-ink text-bone shadow-md flex-shrink-0 active:scale-95 transition-transform"
        >
          {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {/* Mobile dropdown */}
      <div
        className={`mobile-dropdown overflow-hidden transition-[max-height,opacity] duration-500 ease-out ${
          open ? "max-h-[900px] opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        <div className="container-pad pb-6 pt-2">
          {/* Featured CTA */}
          <a
            onClick={() => setOpen(false)}
            href="#cta"
            className="relative block overflow-hidden rounded-3xl bg-ink text-bone p-5 group mb-3"
          >
            <div className="absolute -top-12 -right-12 h-32 w-32 rounded-full bg-saffron/30 blur-2xl" />
            <div className="absolute top-3 right-3 text-[10px] uppercase tracking-[0.22em] font-mono bg-bone/15 backdrop-blur px-2.5 py-1 rounded-full">
              2026–27
            </div>
            <div className="relative">
              <div className="text-[10px] uppercase tracking-[0.22em] font-mono text-saffron">
                Admissions open
              </div>
              <div className="font-display text-2xl leading-tight mt-1">
                Begin your<br />application
              </div>
              <div className="mt-4 inline-flex items-center gap-2 rounded-full bg-saffron text-ink px-4 py-2 text-sm font-medium">
                Apply now
                <ArrowUpRight className="h-4 w-4" />
              </div>
            </div>
          </a>

          {/* Section label */}
          <div className="text-[10px] uppercase tracking-[0.22em] font-mono text-ink/45 px-1 pt-2 pb-3">
            Navigate
          </div>

          {/* Nav links */}
          <ul className="rounded-3xl border border-ink/10 bg-bone overflow-hidden">
            {links.map((l, i) => {
              const Icon = l.icon;
              return (
                <li
                  key={l.label}
                  className="border-b border-ink/5 last:border-0"
                  style={{
                    opacity: open ? 1 : 0,
                    transform: open ? "translateY(0)" : "translateY(-6px)",
                    transition: `opacity 400ms ${
                      i * 40 + 100
                    }ms ease, transform 400ms ${i * 40 + 100}ms ease`,
                  }}
                >
                  <a
                    href={l.href}
                    onClick={() => setOpen(false)}
                    className="flex items-center gap-4 px-4 py-4 group active:bg-ink/5 transition-colors"
                  >
                    <span className="grid h-10 w-10 place-items-center rounded-xl bg-saffron/10 text-saffron group-active:bg-ink group-active:text-bone transition-colors">
                      <Icon className="h-4 w-4" />
                    </span>
                    <span className="flex-1 min-w-0">
                      <span className="block font-medium text-ink">
                        {l.label}
                      </span>
                      <span className="block text-[11px] tracking-[0.16em] uppercase text-ink/45 font-mono mt-0.5">
                        {l.hint}
                      </span>
                    </span>
                    <ArrowUpRight className="h-4 w-4 text-ink/35 group-active:text-ink transition-colors" />
                  </a>
                </li>
              );
            })}
          </ul>

          {/* Footer strip */}
          <div className="mt-4 rounded-3xl border border-ink/10 bg-bone p-4">
            <div className="text-[10px] uppercase tracking-[0.22em] font-mono text-ink/45 mb-3">
              Get in touch
            </div>
            <div className="grid grid-cols-2 gap-2 mb-3">
              <a
                href="tel:+917900000000"
                className="flex items-center gap-2 rounded-2xl bg-bone/0 hover:bg-ink hover:text-bone border border-ink/10 px-3 py-3 text-sm transition-colors"
              >
                <Phone className="h-4 w-4 text-saffron" />
                <span className="font-medium">Call</span>
              </a>
              <a
                href="mailto:admissions@jguni.in"
                className="flex items-center gap-2 rounded-2xl bg-bone/0 hover:bg-ink hover:text-bone border border-ink/10 px-3 py-3 text-sm transition-colors"
              >
                <Mail className="h-4 w-4 text-saffron" />
                <span className="font-medium">Email</span>
              </a>
            </div>
            <div className="flex items-center justify-between pt-2 border-t border-ink/5">
              <span className="text-[10px] uppercase tracking-[0.22em] text-ink/40 font-mono">
                Follow
              </span>
              <div className="flex items-center gap-2">
                <a
                  href="#"
                  aria-label="Instagram"
                  className="grid h-9 w-9 place-items-center rounded-full border border-ink/10 hover:bg-saffron hover:text-ink hover:border-saffron transition-colors"
                >
                  <Instagram className="h-3.5 w-3.5" />
                </a>
                <a
                  href="#"
                  aria-label="LinkedIn"
                  className="grid h-9 w-9 place-items-center rounded-full border border-ink/10 hover:bg-saffron hover:text-ink hover:border-saffron transition-colors"
                >
                  <Linkedin className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
}
