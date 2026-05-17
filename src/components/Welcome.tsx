"use client";

import { useState } from "react";
import { Play, ArrowUpRight } from "lucide-react";
import VideoModal from "./VideoModal";

type Video = {
  title: string;
  duration: string;
  tag: string;
  photo: string;
  youtubeId: string;
};

const videos: Video[] = [
  {
    title: "A day on a 100-acre campus",
    duration: "3:42",
    tag: "Campus tour",
    photo: "/images/campus/11.jpg",
    youtubeId: "QuRupPh1kAU",
  },
  {
    title: "Inside the IIoT Lab",
    duration: "5:18",
    tag: "Research",
    photo: "/images/campus/12.jpg",
    youtubeId: "P5sIw2tbjYQ",
  },
  {
    title: "Why JG · Director General",
    duration: "2:30",
    tag: "Leadership",
    photo: "/images/leadership/director-general.jpg",
    youtubeId: "QuRupPh1kAU",
  },
  {
    title: "Voices · Class of 2025",
    duration: "4:06",
    tag: "Students",
    photo: "/images/campus/13.jpg",
    youtubeId: "P5sIw2tbjYQ",
  },
];

function VideoCard({
  v,
  big = false,
  onPlay,
}: {
  v: Video;
  big?: boolean;
  onPlay: (id: string) => void;
}) {
  return (
    <button
      onClick={() => onPlay(v.youtubeId)}
      className={`group relative overflow-hidden rounded-3xl text-left text-bone w-full bg-ink ${
        big ? "aspect-[4/5] sm:aspect-[5/6]" : "aspect-[4/3]"
      }`}
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={v.photo}
        alt={v.title}
        loading="lazy"
        className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20" />

      {/* Big play */}
      <div className="absolute inset-0 grid place-items-center">
        <span className="grid h-16 w-16 lg:h-20 lg:w-20 place-items-center rounded-full bg-bone text-ink transition-transform duration-500 group-hover:scale-110">
          <Play className="h-6 w-6 lg:h-7 lg:w-7 fill-current ml-1" />
        </span>
      </div>

      <div className="absolute top-4 left-4 flex items-center gap-2">
        <span className="text-[10px] uppercase tracking-[0.22em] font-mono rounded-full bg-bone/15 backdrop-blur px-3 py-1">
          {v.tag}
        </span>
      </div>
      <div className="absolute top-4 right-4 text-[11px] font-mono bg-bone text-ink rounded-full px-2.5 py-1">
        {v.duration}
      </div>

      <div className="absolute bottom-0 left-0 right-0 p-5 lg:p-6 flex items-end justify-between gap-3">
        <h3 className={`font-display leading-tight ${big ? "text-3xl lg:text-4xl" : "text-xl lg:text-2xl"}`}>
          {v.title}
        </h3>
        <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-bone/15 backdrop-blur group-hover:bg-saffron group-hover:text-ink transition-colors">
          <ArrowUpRight className="h-4 w-4" />
        </span>
      </div>
    </button>
  );
}

export default function Welcome() {
  const [playing, setPlaying] = useState<string | null>(null);

  return (
    <section id="welcome" className="py-24 lg:py-32 relative">
      <div className="mx-auto max-w-[1400px] container-pad">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-14 items-start mb-12 lg:mb-16">
          <div className="lg:col-span-5">
            <div className="pill">— Welcome</div>
            <h2 className="h-display text-4xl sm:text-5xl lg:text-6xl mt-6 leading-[0.95]">
              Welcome to JG University,<br />
              the best in <span className="italic text-saffron">Ahmedabad</span>.
            </h2>
          </div>
          <div className="lg:col-span-7 lg:pt-8">
            <p className="text-lg text-ink/75 leading-relaxed">
              JG University is committed to upgrading education that imparts
              both <span className="text-ink font-medium">cognitive</span> and
              <span className="text-ink font-medium"> experiential</span>{" "}
              knowledge — equipping students for employment, entrepreneurship,
              and the long climb of a meaningful career.
            </p>
            <p className="text-base text-ink/65 leading-relaxed mt-4">
              Watch a few moments from our campus, classrooms, and the people
              who shape them.
            </p>
          </div>
        </div>

        <div className="grid lg:grid-cols-12 gap-4 lg:gap-5">
          <div className="lg:col-span-6">
            <VideoCard v={videos[0]} big onPlay={setPlaying} />
          </div>
          <div className="lg:col-span-6 grid sm:grid-cols-2 gap-4 lg:gap-5 content-start">
            <VideoCard v={videos[1]} onPlay={setPlaying} />
            <VideoCard v={videos[2]} onPlay={setPlaying} />
            <div className="sm:col-span-2">
              <VideoCard v={videos[3]} onPlay={setPlaying} />
            </div>
          </div>
        </div>
      </div>

      <VideoModal youtubeId={playing} onClose={() => setPlaying(null)} />
    </section>
  );
}
