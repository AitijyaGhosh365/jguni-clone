"use client";

import { Camera, ArrowUpRight } from "lucide-react";

type Tile = {
  caption: string;
  tag: string;
  photo: string;
  wide?: boolean;
};

const tiles: Tile[] = [
  { caption: "Central plaza · golden hour", tag: "Architecture", photo: "/images/campus/2.jpg", wide: true },
  { caption: "Library reading hall",        tag: "Learning",     photo: "/images/campus/3.jpg" },
  { caption: "Innovation studio",           tag: "Maker space",  photo: "/images/campus/4.jpg" },
  { caption: "Moot court",                  tag: "Law school",   photo: "/images/campus/5.jpg" },
  { caption: "IIoT factory floor",          tag: "Research",     photo: "/images/campus/6.jpg" },
  { caption: "Sports complex",              tag: "Athletics",    photo: "/images/campus/10.jpg", wide: true },
  { caption: "Residence quad at dusk",      tag: "Hostels",      photo: "/images/campus/7.jpg" },
];

export default function Gallery() {
  return (
    <section id="campus" className="py-24 lg:py-32">
      <div className="mx-auto max-w-[1400px] container-pad">
        <div className="grid lg:grid-cols-12 gap-10 items-end mb-10 lg:mb-14">
          <div className="lg:col-span-7">
            <div className="pill">— Campus</div>
            <h2 className="h-display text-4xl sm:text-5xl lg:text-7xl mt-6">
              A hundred acres,<br />
              one <span className="italic text-saffron">campus</span>.
            </h2>
          </div>
          <div className="lg:col-span-5 flex flex-col gap-4">
            <p className="text-lg text-ink/70 leading-relaxed">
              From sun-soaked plazas to round-the-clock labs — every corner is
              designed for the rhythm of student life.
            </p>
            <a
              href="#cta"
              className="inline-flex items-center gap-2 text-sm font-medium text-ink hover:text-saffron transition-colors group"
            >
              <Camera className="h-4 w-4" />
              Book a campus visit
              <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
            </a>
          </div>
        </div>

        {/* Grid: 1-col mobile, 2-col tablet, 3-col desktop.
            Wide tiles span 2 cols at sm/lg and use aspect-[2/1].
            Narrow tiles use aspect-square.
            Result: in a 3-col row, a (2-col wide @ 2:1) and (1-col @ 1:1) are the SAME height.
            No row-span, no overflow, no overlap. */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 lg:gap-5">
          {tiles.map((t, i) => (
            <figure
              key={t.caption}
              style={{ animationDelay: `${i * 60}ms` }}
              className={`relative overflow-hidden rounded-3xl text-bone group cursor-pointer animate-fade-up bg-ink/20 ${
                t.wide
                  ? "sm:col-span-2 aspect-[2/1]"
                  : "aspect-square"
              }`}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={t.photo}
                alt={t.caption}
                loading="lazy"
                className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/15" />
              <figcaption className="absolute inset-0 p-5 lg:p-6 flex flex-col justify-between">
                <span className="self-start text-[10px] uppercase tracking-[0.22em] font-mono rounded-full bg-bone/15 backdrop-blur px-3 py-1">
                  {t.tag}
                </span>
                <div className="flex items-end justify-between gap-3">
                  <h3 className="font-display text-xl lg:text-2xl leading-tight drop-shadow">
                    {t.caption}
                  </h3>
                  <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-bone/15 backdrop-blur group-hover:bg-saffron group-hover:text-ink transition-all duration-300 group-hover:rotate-45">
                    <ArrowUpRight className="h-4 w-4" />
                  </span>
                </div>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
