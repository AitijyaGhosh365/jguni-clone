"use client";

import { useState } from "react";
import { ArrowUpRight, CalendarCheck, MapPin, Phone } from "lucide-react";

export default function CTA() {
  const [sent, setSent] = useState(false);
  return (
    <section id="cta" className="py-24 lg:py-32 relative overflow-hidden">
      <div
        aria-hidden
        className="hidden lg:block pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-[900px] w-[900px] rounded-full bg-saffron/20 blur-3xl"
      />
      <div className="mx-auto max-w-[1400px] container-pad relative">
        <div className="rounded-[36px] bg-ink text-bone overflow-hidden border border-ink/40">
          <div className="grid lg:grid-cols-12">
            {/* Left — pitch */}
            <div className="lg:col-span-7 p-8 lg:p-14 border-r border-bone/10">
              <div className="pill bg-bone/10 border-bone/20 text-bone/80">
                — Admissions 2026–27
              </div>
              <h2 className="h-display text-4xl sm:text-5xl lg:text-7xl mt-6">
                Begin your<br />
                <span className="italic text-saffron">application</span>.
              </h2>
              <p className="mt-6 text-bone/70 text-lg max-w-xl leading-relaxed">
                Tell us where you want to go. We&apos;ll point you to the
                program that gets you there — and a counsellor to walk you
                through it.
              </p>

              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  setSent(true);
                }}
                className="mt-10 grid sm:grid-cols-2 gap-4"
              >
                <label className="flex flex-col gap-2">
                  <span className="text-[10px] uppercase tracking-[0.22em] text-bone/55 font-mono">
                    Full name
                  </span>
                  <input
                    required
                    type="text"
                    placeholder="e.g. Aanya Shah"
                    className="rounded-2xl bg-bone/5 border border-bone/15 px-4 py-3 placeholder:text-bone/30 focus:outline-none focus:border-saffron transition-colors"
                  />
                </label>
                <label className="flex flex-col gap-2">
                  <span className="text-[10px] uppercase tracking-[0.22em] text-bone/55 font-mono">
                    Email
                  </span>
                  <input
                    required
                    type="email"
                    placeholder="you@school.edu"
                    className="rounded-2xl bg-bone/5 border border-bone/15 px-4 py-3 placeholder:text-bone/30 focus:outline-none focus:border-saffron transition-colors"
                  />
                </label>
                <label className="flex flex-col gap-2 sm:col-span-2">
                  <span className="text-[10px] uppercase tracking-[0.22em] text-bone/55 font-mono">
                    Program of interest
                  </span>
                  <select
                    defaultValue=""
                    className="rounded-2xl bg-bone/5 border border-bone/15 px-4 py-3 focus:outline-none focus:border-saffron transition-colors appearance-none"
                  >
                    <option value="" disabled className="text-ink">
                      Select a school or program
                    </option>
                    <option className="text-ink">
                      School of Engineering & Technology
                    </option>
                    <option className="text-ink">School of Business</option>
                    <option className="text-ink">School of Law</option>
                    <option className="text-ink">School of Sciences</option>
                    <option className="text-ink">
                      School of Liberal Arts & Design
                    </option>
                    <option className="text-ink">Doctoral Programs</option>
                  </select>
                </label>

                <button
                  type="submit"
                  className="sm:col-span-2 mt-2 inline-flex items-center justify-center gap-2 rounded-full bg-saffron text-ink px-6 py-4 font-medium hover:bg-bone transition-colors"
                >
                  {sent ? "Thanks — we’ll be in touch" : "Request a callback"}
                  <ArrowUpRight className="h-4 w-4" />
                </button>
              </form>
            </div>

            {/* Right — quick visit info */}
            <div className="lg:col-span-5 p-8 lg:p-14 bg-bone/[0.03] flex flex-col justify-between">
              <div className="space-y-6">
                <div className="rounded-2xl bg-saffron text-ink p-6">
                  <CalendarCheck className="h-7 w-7 mb-3" />
                  <div className="text-[10px] uppercase tracking-[0.22em] font-mono opacity-70">
                    Open day
                  </div>
                  <div className="font-display text-3xl leading-tight mt-1">
                    Sat · 06 Jun 2026
                  </div>
                  <div className="text-sm mt-2 opacity-80">
                    Campus tours, faculty Q&amp;A, live labs — RSVP required.
                  </div>
                </div>

                <div className="rounded-2xl border border-bone/15 p-6">
                  <MapPin className="h-6 w-6 text-saffron mb-3" />
                  <div className="text-[10px] uppercase tracking-[0.22em] font-mono opacity-60">
                    Visit
                  </div>
                  <div className="font-medium mt-1">
                    JG University, Vasna–Bhayli Road
                  </div>
                  <div className="text-sm opacity-70 mt-1">
                    Ahmedabad, Gujarat 380007
                  </div>
                </div>

                <div className="rounded-2xl border border-bone/15 p-6">
                  <Phone className="h-6 w-6 text-saffron mb-3" />
                  <div className="text-[10px] uppercase tracking-[0.22em] font-mono opacity-60">
                    Admissions desk
                  </div>
                  <div className="font-medium mt-1">+91 79 0000 0000</div>
                  <div className="text-sm opacity-70 mt-1">
                    Mon–Sat · 09:00–18:00 IST
                  </div>
                </div>
              </div>

              <div className="mt-8 text-[11px] uppercase tracking-[0.22em] text-bone/45 font-mono">
                Last call · 1 March 2026
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
