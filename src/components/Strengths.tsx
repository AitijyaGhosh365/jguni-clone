"use client";

import {
  Brain,
  Telescope,
  Workflow,
  Users,
  Wifi,
  BookOpen,
  Factory,
  FlaskConical,
} from "lucide-react";

const pillars = [
  {
    Icon: Brain,
    title: "Whole-brain pedagogy",
    body: "Analytical and intuitive faculties trained in tandem. We measure synthesis, not just recall.",
    accent: "bg-saffron/15 text-saffron",
  },
  {
    Icon: Workflow,
    title: "Interdisciplinary by design",
    body: "Cross-school electives, shared studios, and capstones that span departments.",
    accent: "bg-coral/15 text-coral",
  },
  {
    Icon: Telescope,
    title: "Immersive & experiential",
    body: "Wet labs, moot courts, trading floors, fabrication shops — every theory has a room.",
    accent: "bg-moss/15 text-moss",
  },
  {
    Icon: Users,
    title: "Faculty from the field",
    body: "Working clinicians, founders, and litigators teach beside lifelong academics.",
    accent: "bg-ink/10 text-ink",
  },
];

const features = [
  { Icon: Factory, title: "IIoT Lab", body: "Industrial sensors meet edge AI" },
  { Icon: FlaskConical, title: "R&D + Incubation", body: "Seed grants and patent counsel" },
  { Icon: BookOpen, title: "Tech-enabled Library", body: "24/7 access, AI-assisted search" },
  { Icon: Wifi, title: "Connected Campus", body: "Wi-Fi 6 across every classroom" },
];

export default function Strengths() {
  return (
    <section id="strengths" className="py-24 lg:py-32 relative">
      <div className="mx-auto max-w-[1400px] container-pad">
        <div className="grid lg:grid-cols-12 gap-10 items-end mb-12 lg:mb-16">
          <div className="lg:col-span-7">
            <div className="pill">— Why JG</div>
            <h2 className="h-display text-4xl sm:text-5xl lg:text-7xl mt-6">
              Four pillars,<br />
              <span className="italic text-saffron">one</span> coherent campus.
            </h2>
          </div>
          <p className="lg:col-span-5 text-lg text-ink/70 leading-relaxed">
            Our institutional model is the byproduct of six decades of
            iteration — each pillar load-bearing, each engineered to compound
            into the next.
          </p>
        </div>

        {/* Pillars */}
        <div className="grid sm:grid-cols-2 gap-4 lg:gap-5">
          {pillars.map((p, i) => (
            <article
              key={p.title}
              style={{ animationDelay: `${i * 100}ms` }}
              className="animate-fade-up group relative rounded-3xl border border-ink/10 bg-bone p-8 lg:p-10 overflow-hidden hover:border-ink hover:-translate-y-1 transition-all duration-500"
            >
              <div className="flex items-start justify-between mb-12">
                <div
                  className={`grid h-14 w-14 place-items-center rounded-2xl ${p.accent}`}
                >
                  <p.Icon className="h-6 w-6" />
                </div>
                <span className="font-display text-7xl leading-none text-ink/10 group-hover:text-ink/20 transition-colors">
                  0{i + 1}
                </span>
              </div>
              <h3 className="font-display text-3xl lg:text-4xl leading-tight">
                {p.title}
              </h3>
              <p className="mt-4 text-ink/70 max-w-md leading-relaxed">
                {p.body}
              </p>
            </article>
          ))}
        </div>

        {/* Campus features mini-strip */}
        <div className="mt-16 rounded-3xl bg-ink text-bone p-8 lg:p-10">
          <div className="flex flex-wrap items-center justify-between gap-6 mb-8">
            <div>
              <div className="text-[10px] uppercase tracking-[0.24em] text-bone/55 font-mono">
                Campus
              </div>
              <h3 className="font-display text-3xl lg:text-4xl mt-2">
                A 100-acre laboratory.
              </h3>
            </div>
            <p className="max-w-sm text-bone/65">
              Infrastructure tuned for the kind of learning that doesn&apos;t
              fit in a lecture hall.
            </p>
          </div>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {features.map((f) => (
              <div
                key={f.title}
                className="rounded-2xl border border-bone/15 p-5 hover:bg-bone hover:text-ink transition-colors duration-500 group"
              >
                <f.Icon className="h-6 w-6 text-saffron group-hover:text-ink transition-colors mb-6" />
                <div className="font-display text-xl">{f.title}</div>
                <div className="text-xs uppercase tracking-[0.18em] mt-2 opacity-65">
                  {f.body}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Partners marquee */}
        <div className="mt-20">
          <div className="text-center text-[10px] uppercase tracking-[0.3em] text-ink/55 font-mono mb-6">
            Industry & academic partners
          </div>
          <div className="ticker-fade">
            <div className="flex w-max animate-marquee-slow gap-16 whitespace-nowrap items-center">
              {Array.from({ length: 2 }).map((_, i) => (
                <div key={i} className="flex items-center gap-16">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src="/images/partners/ibm.png" alt="IBM" className="h-10 opacity-60 hover:opacity-100 transition-opacity" />
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src="/images/partners/isro.png" alt="ISRO" className="h-12 opacity-60 hover:opacity-100 transition-opacity" />
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src="/images/partners/yudiz.png" alt="Yudiz" className="h-8 opacity-60 hover:opacity-100 transition-opacity" />
                  {["TCS", "Microsoft", "Adobe", "Wipro", "Infosys", "Accenture", "L&T"].map((n) => (
                    <span
                      key={`${i}-${n}`}
                      className="font-display text-3xl text-ink/40 hover:text-ink transition-colors"
                    >
                      {n}
                    </span>
                  ))}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
