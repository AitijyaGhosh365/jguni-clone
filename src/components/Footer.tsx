"use client";

import { Instagram, Linkedin, Youtube, Twitter, ArrowUp } from "lucide-react";

const columns = [
  {
    title: "Schools",
    links: [
      "Engineering & Technology",
      "Business",
      "Sciences",
      "Law",
      "Liberal Arts & Design",
    ],
  },
  {
    title: "Admissions",
    links: ["UG · 2026–27", "PG · 2026–27", "Doctoral", "International", "Scholarships"],
  },
  {
    title: "Campus",
    links: ["Visit Ahmedabad", "Hostels", "Libraries", "Sports", "Health & Wellness"],
  },
  {
    title: "Research",
    links: ["R&D Centre", "Incubator", "IIoT Lab", "Publications", "Patents"],
  },
];

export default function Footer() {
  return (
    <footer className="bg-ink text-bone pt-20 pb-10 relative overflow-hidden">
      <div className="mx-auto max-w-[1400px] container-pad">
        {/* Massive wordmark */}
        <div className="mb-16 lg:mb-24">
          <a
            href="#top"
            className="inline-flex items-center gap-3 text-[11px] uppercase tracking-[0.22em] text-bone/55 hover:text-saffron transition-colors font-mono"
          >
            <ArrowUp className="h-4 w-4" />
            Back to top
          </a>
        </div>

        <div className="grid lg:grid-cols-12 gap-10 mb-16">
          <div className="lg:col-span-4">
            <div className="flex items-center gap-4 mb-5">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/images/logo.svg"
                alt="JG University"
                className="h-16 w-auto brightness-110"
              />
              <span className="font-display text-3xl leading-none">JG University</span>
            </div>
            <p className="text-bone/65 leading-relaxed max-w-sm">
              An ASIA Charitable Trust institution. Six decades of educational
              service, one new campus for the next century.
            </p>
            <div className="mt-6 flex items-center gap-2">
              {[Instagram, Linkedin, Youtube, Twitter].map((Icon, i) => (
                <a
                  key={i}
                  href="#"
                  aria-label="Social link"
                  className="grid h-10 w-10 place-items-center rounded-full border border-bone/15 hover:bg-saffron hover:text-ink hover:border-saffron transition-all"
                >
                  <Icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>

          <div className="lg:col-span-8 grid grid-cols-2 sm:grid-cols-4 gap-6 lg:gap-10">
            {columns.map((c) => (
              <div key={c.title}>
                <div className="text-[10px] uppercase tracking-[0.24em] text-bone/45 font-mono mb-4">
                  {c.title}
                </div>
                <ul className="space-y-2.5">
                  {c.links.map((l) => (
                    <li key={l}>
                      <a
                        href="#"
                        className="text-bone/80 hover:text-saffron transition-colors"
                      >
                        {l}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* Display wordmark */}
        <div className="border-t border-bone/10 pt-8">
          <div className="font-display text-[clamp(4rem,17vw,16rem)] leading-[0.85] tracking-tightest text-bone/95 select-none break-all">
            JGUni.
          </div>
          <div className="mt-10 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-4 text-xs text-bone/45 font-mono uppercase tracking-[0.18em]">
            <span>© 2026 JG University · Ahmedabad, Gujarat</span>
            <div className="flex flex-wrap gap-x-6 gap-y-2">
              <a href="#" className="hover:text-saffron transition-colors">
                Privacy
              </a>
              <a href="#" className="hover:text-saffron transition-colors">
                Terms
              </a>
              <a href="#" className="hover:text-saffron transition-colors">
                Accessibility
              </a>
              <a href="#" className="hover:text-saffron transition-colors">
                Press
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
