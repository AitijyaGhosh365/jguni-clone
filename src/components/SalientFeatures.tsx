"use client";

import { Check } from "lucide-react";

const features = [
  {
    title: "Outcome-engineered curriculum",
    body: "Every program is reverse-engineered from the kind of work students will do after graduation — not the textbooks that came before.",
  },
  {
    title: "NEP 2020 + UGC compliant",
    body: "Multi-disciplinary credit framework with global articulation and an exit-anytime degree ladder.",
  },
  {
    title: "Industry-embedded faculty",
    body: "Working clinicians, founders, litigators, and engineers teach beside lifelong academics — knowledge stays current.",
  },
  {
    title: "Internships in semester one",
    body: "We do not wait for graduation to put you in the room. Apprenticeships are wired into the first-year arc.",
  },
  {
    title: "R&D and Incubation Centre",
    body: "Seed grants, patent counsel, and access to maker labs for student ventures from day one.",
  },
  {
    title: "Global academic partnerships",
    body: "Articulation and exchange with universities across the UK, US, and South-East Asia.",
  },
  {
    title: "Tech-enabled, 24/7 campus",
    body: "Wi-Fi 6 throughout, AI-assisted library search, biometric access, and round-the-clock lab availability.",
  },
  {
    title: "Wellness, sport, residence",
    body: "On-campus medical centre, courts and turfs, and modern hostels designed around community life.",
  },
];

export default function SalientFeatures() {
  return (
    <section id="features" className="py-24 lg:py-32 bg-ink text-bone relative overflow-hidden">
      <div
        aria-hidden
        className="hidden lg:block absolute -top-32 -right-32 h-[500px] w-[500px] rounded-full bg-saffron/20 blur-3xl"
      />
      <div className="mx-auto max-w-[1400px] container-pad relative">
        <div className="grid lg:grid-cols-12 gap-10 items-end mb-12 lg:mb-16">
          <div className="lg:col-span-7">
            <div className="pill bg-bone/10 border-bone/20 text-bone/80">
              — Salient Features
            </div>
            <h2 className="h-display text-4xl sm:text-5xl lg:text-7xl mt-6">
              Eight reasons,<br />
              <span className="italic text-saffron">no fine print</span>.
            </h2>
          </div>
          <p className="lg:col-span-5 text-lg text-bone/65 leading-relaxed">
            What we promise on the prospectus — and what shows up the day you
            walk in.
          </p>
        </div>

        <ol className="grid sm:grid-cols-2 gap-x-10 gap-y-2">
          {features.map((f, i) => (
            <li
              key={f.title}
              style={{ animationDelay: `${i * 70}ms` }}
              className="animate-fade-up group flex gap-5 py-6 border-b border-bone/10"
            >
              <div className="flex flex-col items-center pt-1">
                <span className="font-mono text-[11px] tracking-[0.22em] text-saffron">
                  0{i + 1}
                </span>
                <span className="mt-3 grid h-9 w-9 place-items-center rounded-full border border-bone/20 group-hover:bg-saffron group-hover:text-ink group-hover:border-saffron transition-all">
                  <Check className="h-4 w-4" />
                </span>
              </div>
              <div>
                <h3 className="font-display text-2xl lg:text-3xl leading-tight">
                  {f.title}
                </h3>
                <p className="text-bone/65 mt-2 max-w-md leading-relaxed">
                  {f.body}
                </p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
