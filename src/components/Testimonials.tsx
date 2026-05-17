"use client";

import { useState } from "react";
import { ArrowLeft, ArrowRight, Quote } from "lucide-react";

type Voice = {
  quote: string;
  name: string;
  role: string;
  batch: string;
  photo: string;
};

const voices: Voice[] = [
  {
    quote:
      "JG put me in rooms I had no business being in — and then taught me to deserve them. Three years later I'm scoring films I would have only dreamed of watching.",
    name: "Jigardan Gadhvi",
    role: "Playback Singer · Mumbai",
    batch: "Class of '19",
    photo: "/images/alumni/jigardan.jpg",
  },
  {
    quote:
      "The capstone wasn't a project. It was a product, with users on day one. I joined TCS already shipping; my manager noticed within the first month.",
    name: "Devangi Kothari",
    role: "Tech Lead · TCS",
    batch: "Class of '21",
    photo: "/images/alumni/devangi.webp",
  },
  {
    quote:
      "The faculty didn't just teach me banking — they sent me to one. By placement week I had a portfolio of real deals I'd helped close.",
    name: "Mitali Bhatt",
    role: "Relationship Manager · ICICI",
    batch: "Class of '22",
    photo: "/images/alumni/mitali.webp",
  },
  {
    quote:
      "I came in thinking I'd be an accountant. I'm leaving as a forensic analyst working international fraud cases. The interdisciplinary electives changed my trajectory entirely.",
    name: "Janet D'Souza",
    role: "Forensic Analyst · Deloitte",
    batch: "Class of '23",
    photo: "/images/alumni/janet.webp",
  },
  {
    quote:
      "JG's R&D centre gave me my first patent before I even graduated. They treated me like a researcher, not a student.",
    name: "Javani Trivedi",
    role: "Founder · Quanta Labs",
    batch: "Class of '20",
    photo: "/images/alumni/javani.webp",
  },
  {
    quote:
      "Skills I had no idea I possessed — JG drew them out of me. The campus was a stage; the curriculum, a script I learned to improvise.",
    name: "Shruti Patel",
    role: "Art Director · Disney",
    batch: "Class of '18",
    photo: "/images/alumni/shruti.jpg",
  },
  {
    quote:
      "The internship pipeline is unreal. I was at three firms before graduation — and joined the fourth full-time before convocation.",
    name: "Rutuja Sharma",
    role: "Product Manager · Razorpay",
    batch: "Class of '22",
    photo: "/images/alumni/rutuja.webp",
  },
  {
    quote:
      "I owe my entire research career to JG's labs. The equipment was current, the supervisors patient, and the questions hard.",
    name: "Jyotsna Nair",
    role: "PhD Candidate · IISc",
    batch: "Class of '20",
    photo: "/images/alumni/jyotsna.webp",
  },
];

export default function Testimonials() {
  const [idx, setIdx] = useState(0);
  const v = voices[idx];

  const next = () => setIdx((i) => (i + 1) % voices.length);
  const prev = () => setIdx((i) => (i - 1 + voices.length) % voices.length);

  return (
    <section id="voices" className="py-24 lg:py-32">
      <div className="mx-auto max-w-[1400px] container-pad">
        <div className="grid lg:grid-cols-12 gap-10 items-end mb-12 lg:mb-16">
          <div className="lg:col-span-7">
            <div className="pill">— Alumni Voices</div>
            <h2 className="h-display text-4xl sm:text-5xl lg:text-7xl mt-6">
              The receipts<br />
              speak <span className="italic text-saffron">first</span>.
            </h2>
          </div>
          <p className="lg:col-span-5 text-lg text-ink/70 leading-relaxed">
            Twelve thousand graduates. Studios in Mumbai, banks in Singapore,
            labs in Bangalore. The campus shows up in what they ship.
          </p>
        </div>

        <div className="grid lg:grid-cols-12 gap-6 lg:gap-10 items-stretch">
          {/* Featured card */}
          <article
            key={v.name}
            className="lg:col-span-8 relative rounded-3xl bg-ink text-bone p-6 sm:p-10 lg:p-14 overflow-hidden min-h-[420px] sm:min-h-[460px] flex flex-col justify-between animate-fade-in"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={v.photo}
              alt={v.name}
              className="absolute inset-0 h-full w-full object-cover opacity-30"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-ink via-ink/85 to-ink/55" />

            <Quote className="relative h-10 w-10 text-saffron mb-6" />
            <blockquote className="relative font-display text-2xl sm:text-3xl lg:text-5xl leading-[1.15] tracking-tight max-w-3xl">
              &ldquo;{v.quote}&rdquo;
            </blockquote>
            <div className="relative mt-10 flex items-center justify-between gap-4">
              <div className="flex items-center gap-4">
                <div className="h-14 w-14 rounded-full overflow-hidden bg-saffron/20 ring-2 ring-saffron/40">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={v.photo} alt={v.name} className="h-full w-full object-cover" />
                </div>
                <div>
                  <div className="font-display text-2xl leading-tight">
                    {v.name}
                  </div>
                  <div className="text-xs uppercase tracking-[0.22em] text-bone/60 font-mono mt-1">
                    {v.role} · {v.batch}
                  </div>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <button
                  onClick={prev}
                  aria-label="Previous testimonial"
                  className="grid h-11 w-11 place-items-center rounded-full border border-bone/20 hover:bg-bone hover:text-ink transition-colors"
                >
                  <ArrowLeft className="h-4 w-4" />
                </button>
                <button
                  onClick={next}
                  aria-label="Next testimonial"
                  className="grid h-11 w-11 place-items-center rounded-full border border-bone/20 hover:bg-bone hover:text-ink transition-colors"
                >
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          </article>

          {/* Side list */}
          <div className="lg:col-span-4 grid grid-cols-1 gap-3">
            {voices.map((vv, i) => (
              <button
                key={vv.name}
                onClick={() => setIdx(i)}
                className={`text-left rounded-2xl p-3 transition-all duration-300 border ${
                  i === idx
                    ? "bg-saffron border-saffron text-ink"
                    : "border-ink/10 hover:border-ink/30 bg-bone"
                }`}
              >
                <div className="flex items-center gap-3">
                  <div className="h-10 w-10 rounded-full overflow-hidden shrink-0 bg-ink/10">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={vv.photo} alt={vv.name} className="h-full w-full object-cover" />
                  </div>
                  <div className="min-w-0">
                    <div className="font-medium truncate">{vv.name}</div>
                    <div
                      className={`text-[10px] uppercase tracking-[0.18em] truncate font-mono ${
                        i === idx ? "text-ink/70" : "text-ink/50"
                      }`}
                    >
                      {vv.role}
                    </div>
                  </div>
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
