"use client";

import { ArrowDown, ArrowUpRight, Sparkles } from "lucide-react";

export default function Hero() {
  return (
    <section
      id="top"
      className="relative pt-32 lg:pt-40 pb-16 lg:pb-24 overflow-hidden"
    >

      <div className="mx-auto max-w-[1400px] container-pad">
        {/* Top label row */}
        <div className="flex flex-wrap items-center justify-between gap-4 mb-10 lg:mb-14">
          <span className="pill animate-fade-in">
            <span className="h-1.5 w-1.5 rounded-full bg-coral animate-pulse" />
            Admissions Open · 2026–27
          </span>
          <div className="hidden md:flex items-center gap-4 text-xs tracking-[0.18em] uppercase text-ink/55 font-mono">
            <span>Ahmedabad, IN</span>
            <span className="h-1 w-1 rounded-full bg-ink/30" />
            <span>UGC Approved</span>
            <span className="h-1 w-1 rounded-full bg-ink/30" />
            <span>NEP 2020 Compliant</span>
          </div>
        </div>

        {/* Headline layout */}
        <div className="grid lg:grid-cols-12 gap-8 lg:gap-12 items-end">
          <div className="lg:col-span-8">
            <h1 className="h-display text-[clamp(3.4rem,13vw,8.5rem)] lg:text-[8.5vw] xl:text-[140px]">
              <span className="block animate-fade-up" style={{ animationDelay: "60ms" }}>
                Knowledge
              </span>
              <span
                className="block animate-fade-up text-ink/40"
                style={{ animationDelay: "160ms" }}
              >
                beyond
              </span>
              <span
                className="block animate-fade-up relative"
                style={{ animationDelay: "260ms" }}
              >
                <span className="relative inline-block">
                  books
                  <svg
                    aria-hidden
                    viewBox="0 0 400 18"
                    className="absolute -bottom-2 left-0 h-3 w-full text-saffron"
                    fill="none"
                  >
                    <path
                      d="M3 12 C 80 2, 160 18, 240 8 S 380 14, 397 6"
                      stroke="currentColor"
                      strokeWidth="6"
                      strokeLinecap="round"
                    />
                  </svg>
                </span>
                <span className="inline-block ml-2 sm:ml-4 align-middle">
                  <Sparkles className="inline h-7 w-7 sm:h-10 sm:w-10 text-saffron animate-spin-slow" />
                </span>
              </span>
            </h1>
          </div>

          <div className="lg:col-span-4 flex flex-col gap-6 lg:pb-6 animate-fade-up" style={{ animationDelay: "360ms" }}>
            <p className="text-lg text-ink/75 leading-relaxed max-w-md">
              Six decades of academic legacy, reimagined as an interdisciplinary
              university in Ahmedabad — where curiosity is a curriculum and the
              campus is a laboratory.
            </p>
            <div className="flex flex-wrap gap-3">
              <a href="#programs" className="btn-primary">
                Explore programs
                <ArrowUpRight className="h-4 w-4" />
              </a>
              <a href="#about" className="btn-ghost">
                Our philosophy
                <ArrowDown className="h-4 w-4" />
              </a>
            </div>
          </div>
        </div>

        {/* Stats / portrait band */}
        <div className="mt-12 sm:mt-16 lg:mt-24 grid grid-cols-2 md:grid-cols-4 lg:grid-cols-12 gap-4 sm:gap-6 lg:gap-8 items-stretch">
          <div className="lg:col-span-3 rounded-3xl bg-ink text-bone p-5 sm:p-6 flex flex-col justify-between min-h-[180px] sm:min-h-[200px] hover:-translate-y-1 transition-transform duration-500">
            <div className="text-[10px] tracking-[0.24em] uppercase text-bone/60 font-mono">
              Legacy
            </div>
            <div>
              <div className="font-display text-5xl sm:text-6xl leading-none">60<span className="text-saffron">+</span></div>
              <div className="text-sm text-bone/70 mt-2">
                years of educational stewardship since 1965
              </div>
            </div>
          </div>

          <div className="lg:col-span-3 rounded-3xl border border-ink/15 p-5 sm:p-6 flex flex-col justify-between min-h-[180px] sm:min-h-[200px] hover:-translate-y-1 transition-transform duration-500">
            <div className="text-[10px] tracking-[0.24em] uppercase text-ink/55 font-mono">
              Ecosystem
            </div>
            <div>
              <div className="font-display text-5xl sm:text-6xl leading-none">17</div>
              <div className="text-sm text-ink/70 mt-2">
                colleges & 3 schools under ASIA Charitable Trust
              </div>
            </div>
          </div>

          {/* Portrait card — real campus photo */}
          <div className="lg:col-span-4 col-span-2 md:col-span-4 rounded-3xl bg-ink text-bone relative overflow-hidden min-h-[200px] sm:min-h-[240px] flex items-end hover:-translate-y-1 transition-transform duration-500 group">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/images/campus/1.jpg"
              alt="JG University campus"
              className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20" />
            <div className="relative p-6">
              <div className="text-[10px] tracking-[0.24em] uppercase text-bone/75 font-mono">
                The Campus
              </div>
              <div className="font-display text-2xl sm:text-3xl leading-tight mt-1 max-w-[14ch]">
                Where minds meet new mornings.
              </div>
            </div>
          </div>

          <div className="lg:col-span-2 col-span-2 md:col-span-4 rounded-3xl border border-ink/15 p-5 sm:p-6 flex flex-col justify-between min-h-[180px] sm:min-h-[200px] hover:-translate-y-1 transition-transform duration-500">
            <div className="text-[10px] tracking-[0.24em] uppercase text-ink/55 font-mono">
              Faculty
            </div>
            <div>
              <div className="font-display text-5xl sm:text-6xl leading-none">40<span className="text-coral">+</span></div>
              <div className="text-sm text-ink/70 mt-2">
                across academia & industry
              </div>
            </div>
          </div>
        </div>

        {/* Marquee */}
        <div className="mt-16 lg:mt-24 ticker-fade">
          <div className="flex w-max animate-marquee gap-12 whitespace-nowrap text-ink/65">
            {Array.from({ length: 2 }).map((_, i) => (
              <div key={i} className="flex items-center gap-12">
                {[
                  "Industry 4.0",
                  "AI · ML · Data",
                  "Clinical Embryology",
                  "Quantum Computing",
                  "Cyber Forensics",
                  "Aviation & Hospitality",
                  "Blockchain",
                  "Full-Stack Architect",
                  "International Trade",
                  "Metaverse Studios",
                ].map((t) => (
                  <span
                    key={`${i}-${t}`}
                    className="font-display text-2xl sm:text-3xl lg:text-5xl tracking-tight flex items-center gap-8 sm:gap-12"
                  >
                    {t}
                    <span className="h-2 w-2 rounded-full bg-saffron" />
                  </span>
                ))}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
