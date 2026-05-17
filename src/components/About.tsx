"use client";

import { Quote } from "lucide-react";
import { useReveal } from "@/lib/reveal";

function PortraitCard({
  name,
  role,
  photo,
}: {
  name: string;
  role: string;
  photo: string;
}) {
  return (
    <div className="rounded-3xl border border-ink/10 bg-bone overflow-hidden group hover:-translate-y-1 transition-transform duration-500">
      <div className="aspect-[4/5] relative overflow-hidden bg-ink/10">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={photo}
          alt={name}
          className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10" />
        <div className="absolute bottom-4 left-4 right-4 text-bone">
          <div className="text-[10px] tracking-[0.24em] uppercase opacity-80 font-mono">
            {role}
          </div>
          <div className="font-display text-2xl leading-tight mt-1">{name}</div>
        </div>
      </div>
    </div>
  );
}

export default function About() {
  const { ref, visible } = useReveal<HTMLDivElement>();
  return (
    <section id="about" className="py-24 lg:py-32">
      <div className="mx-auto max-w-[1400px] container-pad" ref={ref}>
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-16">
          {/* Left meta column */}
          <div className="lg:col-span-4">
            <div className="sticky top-32">
              <div className="pill">— Our Philosophy</div>
              <h2 className="h-display text-4xl sm:text-5xl lg:text-6xl mt-6">
                Where knowing<br />
                becomes <span className="italic text-saffron">doing</span>.
              </h2>
              <p className="text-ink/70 mt-6 leading-relaxed">
                We don&apos;t teach disciplines in isolation. We thread
                cognitive depth with experiential rigor so that graduates leave
                with capability, not just credentials.
              </p>

              <div className="mt-10 rounded-3xl bg-ink text-bone p-8">
                <Quote className="h-7 w-7 text-saffron mb-4" />
                <p className="font-display text-2xl leading-snug">
                  Knowledge is the power that no one can take away from you.
                </p>
                <div className="mt-6 text-[11px] tracking-[0.22em] uppercase text-bone/60 font-mono">
                  Founding Principle · ASIA Charitable Trust
                </div>
              </div>
            </div>
          </div>

          {/* Right narrative + leadership */}
          <div className="lg:col-span-8 space-y-16">
            <div
              className={`prose-lg max-w-none transition-all duration-700 ${
                visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
              }`}
            >
              <div className="grid sm:grid-cols-2 gap-6 lg:gap-10">
                <p className="text-lg lg:text-xl text-ink/85 leading-relaxed">
                  Born from <span className="font-display italic">six decades</span>{" "}
                  of educational stewardship, JG University reimagines the
                  Indian campus for a post-disciplinary era — pairing
                  whole-brain pedagogy with faculty who&apos;ve shipped products,
                  argued cases, and run wards.
                </p>
                <p className="text-base text-ink/70 leading-relaxed">
                  Our 100-acre Ahmedabad campus is a vertically-integrated
                  ecosystem: 17 colleges, three schools, R&amp;D &amp; incubation,
                  industry partnerships with IBM and ISRO, and a curriculum
                  refactored on top of NEP 2020.
                </p>
              </div>

              <div className="mt-12 grid grid-cols-2 lg:grid-cols-4 gap-4">
                {[
                  ["100", "acre campus"],
                  ["17", "colleges"],
                  ["12", "doctoral tracks"],
                  ["24/7", "facility access"],
                ].map(([k, v]) => (
                  <div
                    key={k}
                    className="rounded-2xl border border-ink/10 p-5 bg-bone hover:bg-ink hover:text-bone transition-colors duration-500 group"
                  >
                    <div className="font-display text-4xl">{k}</div>
                    <div className="text-xs uppercase tracking-[0.18em] text-ink/55 group-hover:text-bone/70 mt-2">
                      {v}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <div className="flex items-end justify-between mb-6">
                <h3 className="font-display text-3xl lg:text-4xl">
                  The people steering it.
                </h3>
                <div className="hidden sm:block text-[10px] tracking-[0.24em] uppercase text-ink/55 font-mono">
                  Leadership
                </div>
              </div>
              <div className="grid sm:grid-cols-2 gap-6">
                <PortraitCard
                  name="M. P. Chandran"
                  role="President"
                  photo="/images/leadership/president.jpg"
                />
                <PortraitCard
                  name="Dr. CA Achyut Dani"
                  role="Director General"
                  photo="/images/leadership/director-general.jpg"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
