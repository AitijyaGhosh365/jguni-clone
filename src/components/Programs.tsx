"use client";

import { useState } from "react";
import {
  Atom,
  Briefcase,
  Code2,
  Microscope,
  Scale,
  GraduationCap,
  Cpu,
  Network,
  ShieldCheck,
  Plane,
  ArrowUpRight,
} from "lucide-react";

type Program = {
  title: string;
  duration: string;
  Icon: React.ComponentType<{ className?: string }>;
  blurb: string;
  tag: string;
};

const buckets: Record<string, Program[]> = {
  Undergraduate: [
    {
      title: "B.Tech · AI & Data Science",
      duration: "4 yrs",
      Icon: Cpu,
      blurb:
        "Build with transformers, ship with MLOps. Industry-mentored capstone every semester.",
      tag: "STEM",
    },
    {
      title: "B.Sc · Cyber Forensics",
      duration: "3 yrs",
      Icon: ShieldCheck,
      blurb:
        "Reverse-engineer real incidents in a moot SOC. Co-taught with security practitioners.",
      tag: "STEM",
    },
    {
      title: "iMBA (Integrated)",
      duration: "5 yrs",
      Icon: Briefcase,
      blurb:
        "From foundations to live consulting engagements — a single five-year arc into business.",
      tag: "Business",
    },
    {
      title: "B.Com with ACCA",
      duration: "3–4 yrs",
      Icon: GraduationCap,
      blurb:
        "Global accountancy qualification, woven into the undergraduate degree.",
      tag: "Commerce",
    },
    {
      title: "B.Sc · Clinical Embryology",
      duration: "3 yrs",
      Icon: Microscope,
      blurb:
        "One of India’s only undergraduate IVF-lab pathways. Wet-lab from semester one.",
      tag: "Life Sciences",
    },
    {
      title: "LL.B.",
      duration: "3 yrs",
      Icon: Scale,
      blurb:
        "Doctrinal rigor meets clinical practice in our in-house legal aid centre.",
      tag: "Law",
    },
  ],
  Postgraduate: [
    {
      title: "MBA · International Trade & Finance",
      duration: "2 yrs",
      Icon: Briefcase,
      blurb:
        "Cross-border deal-making, treasury, and Incoterms taught by working CFOs.",
      tag: "Business",
    },
    {
      title: "M.Sc · Cyber Security",
      duration: "2 yrs",
      Icon: ShieldCheck,
      blurb:
        "Red-team and blue-team residencies, plus a quarter at a partner SOC.",
      tag: "STEM",
    },
    {
      title: "MCA · AI & Full Stack",
      duration: "2 yrs",
      Icon: Code2,
      blurb:
        "Ship a production-grade product before you graduate. Real users, real metrics.",
      tag: "STEM",
    },
    {
      title: "M.Sc · Clinical Embryology",
      duration: "2 yrs",
      Icon: Microscope,
      blurb:
        "Advanced ART techniques, andrology, cryobiology — taught beside practising clinicians.",
      tag: "Life Sciences",
    },
    {
      title: "Masters · Aviation & Hospitality",
      duration: "2 yrs",
      Icon: Plane,
      blurb:
        "Airside operations to luxury service design — taught with industry partners.",
      tag: "Industry",
    },
    {
      title: "LL.M.",
      duration: "2 yrs",
      Icon: Scale,
      blurb:
        "Specialisations across constitutional, corporate, and technology law.",
      tag: "Law",
    },
  ],
  Doctoral: [
    {
      title: "Ph.D · Computing",
      duration: "3–6 yrs",
      Icon: Cpu,
      blurb:
        "Research tracks across systems, AI, and theoretical computer science.",
      tag: "Research",
    },
    {
      title: "Ph.D · Management",
      duration: "3–6 yrs",
      Icon: Briefcase,
      blurb:
        "Strategy, behavioural science, operations — supervised by industry-adjacent scholars.",
      tag: "Research",
    },
    {
      title: "Ph.D · Law",
      duration: "3–6 yrs",
      Icon: Scale,
      blurb:
        "Doctrinal and empirical research with access to clinical legal data.",
      tag: "Research",
    },
    {
      title: "Ph.D · Interdisciplinary",
      duration: "3–6 yrs",
      Icon: Network,
      blurb:
        "Bring a problem; we will assemble the committee across departments.",
      tag: "Research",
    },
  ],
  Certificates: [
    { title: "Metaverse Studio", duration: "12 wks", Icon: Atom, blurb: "Spatial design, real-time rendering, immersive UX.", tag: "Emerging" },
    { title: "Data Science / AI–ML", duration: "16 wks", Icon: Cpu, blurb: "End-to-end ML systems with production deployment.", tag: "Emerging" },
    { title: "Blockchain Engineering", duration: "12 wks", Icon: Network, blurb: "Solidity, ZK proofs, and protocol design fundamentals.", tag: "Emerging" },
    { title: "Industrial IoT", duration: "12 wks", Icon: Cpu, blurb: "Edge devices to OT/IT convergence in real factories.", tag: "Industry" },
    { title: "Cyber Security Ops", duration: "16 wks", Icon: ShieldCheck, blurb: "Threat hunting, incident response, governance.", tag: "Defense" },
    { title: "Full-Stack Architect", duration: "20 wks", Icon: Code2, blurb: "Systems thinking from infra to interface.", tag: "Engineering" },
  ],
};

const tabs = Object.keys(buckets);

const tabImage: Record<string, string> = {
  Undergraduate: "/images/programs/undergraduate.jpg",
  Postgraduate: "/images/programs/postgraduate.jpg",
  Doctoral: "/images/programs/doctoral.jpg",
  Certificates: "/images/programs/certificate.jpg",
};

export default function Programs() {
  const [active, setActive] = useState(tabs[0]);

  return (
    <section id="programs" className="py-24 lg:py-32 bg-ink text-bone relative overflow-hidden">
      <div
        aria-hidden
        className="absolute inset-0 opacity-[0.04] mix-blend-screen pointer-events-none"
        style={{
          backgroundImage:
            "radial-gradient(circle at 20% 20%, #fff 1px, transparent 1px), radial-gradient(circle at 80% 60%, #fff 1px, transparent 1px)",
          backgroundSize: "30px 30px, 50px 50px",
        }}
      />
      <div className="mx-auto max-w-[1400px] container-pad">
        <div className="flex flex-wrap items-end justify-between gap-8 mb-10 lg:mb-14">
          <div className="max-w-2xl">
            <div className="pill bg-bone/10 border-bone/20 text-bone/80">
              — Programs
            </div>
            <h2 className="h-display text-4xl sm:text-5xl lg:text-7xl mt-6">
              Forty-plus paths,<br />
              one <span className="italic text-saffron">north star</span>.
            </h2>
          </div>
          <p className="max-w-sm text-bone/65 text-lg">
            From three-year undergraduate degrees to multi-year doctoral
            pursuits, every program is engineered for the work that comes
            after it.
          </p>
        </div>

        {/* Tabs */}
        <div className="flex flex-wrap gap-2 mb-10">
          {tabs.map((t) => (
            <button
              key={t}
              onClick={() => setActive(t)}
              className={`rounded-full px-5 py-2.5 text-sm font-medium transition-all duration-300 ${
                active === t
                  ? "bg-saffron text-ink shadow-[0_8px_24px_-12px_rgba(224,122,42,0.8)]"
                  : "border border-bone/20 text-bone/70 hover:text-bone hover:border-bone/40"
              }`}
            >
              {t}
            </button>
          ))}
        </div>

        {/* Active tab banner */}
        <div className="mb-6 relative aspect-[16/9] sm:aspect-[21/8] lg:aspect-[28/6] rounded-3xl overflow-hidden bg-bone/[0.04]">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            key={active}
            src={tabImage[active]}
            alt={`${active} programs at JG University`}
            className="absolute inset-0 h-full w-full object-cover animate-fade-in"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-ink via-ink/40 to-transparent" />
          <div className="absolute inset-0 p-5 sm:p-8 lg:p-10 flex items-end">
            <div>
              <div className="text-[10px] uppercase tracking-[0.24em] font-mono text-saffron">
                {active} programs
              </div>
              <div className="font-display text-xl sm:text-3xl lg:text-5xl leading-tight mt-2">
                {buckets[active].length} pathways · one institution
              </div>
            </div>
          </div>
        </div>

        {/* Bento grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 lg:gap-5">
          {buckets[active].map((p, i) => (
            <article
              key={p.title}
              style={{ animationDelay: `${i * 60}ms` }}
              className="animate-fade-up group relative rounded-3xl border border-bone/15 bg-bone/[0.03] p-6 hover:bg-bone hover:text-ink transition-all duration-500 overflow-hidden"
            >
              <div className="flex items-start justify-between mb-10">
                <div className="grid h-11 w-11 place-items-center rounded-xl bg-bone/10 group-hover:bg-ink group-hover:text-bone transition-colors">
                  <p.Icon className="h-5 w-5" />
                </div>
                <span className="text-[10px] uppercase tracking-[0.22em] font-mono opacity-60">
                  {p.tag} · {p.duration}
                </span>
              </div>
              <h3 className="font-display text-2xl lg:text-3xl leading-tight">
                {p.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed opacity-75">
                {p.blurb}
              </p>
              <div className="mt-6 flex items-center gap-2 text-sm font-medium">
                Curriculum
                <ArrowUpRight className="h-4 w-4 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform duration-300" />
              </div>
              <div className="absolute -right-8 -bottom-8 h-24 w-24 rounded-full bg-saffron/0 group-hover:bg-saffron/20 blur-2xl transition-all duration-500" />
            </article>
          ))}
        </div>

        <div className="mt-12 flex justify-center">
          <a
            href="#cta"
            className="inline-flex items-center gap-2 rounded-full bg-bone px-6 py-3 text-sm font-medium text-ink transition-all hover:bg-saffron hover:-translate-y-0.5"
          >
            Download program brochure
            <ArrowUpRight className="h-4 w-4" />
          </a>
        </div>
      </div>
    </section>
  );
}
