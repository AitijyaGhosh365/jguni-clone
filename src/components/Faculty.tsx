"use client";

import { useState } from "react";

type Member = {
  name: string;
  role: string;
  school: string;
  photo: string;
};

const all: Member[] = [
  { name: "Prof. Aarti Patel", role: "Assistant Professor", school: "Sciences", photo: "/images/faculty/aarti-1.jpg" },
  { name: "Dr. Afsar Khan", role: "Associate Professor", school: "Engineering & Tech", photo: "/images/faculty/afsar-1.jpg" },
  { name: "Prof. Cintan Vyas", role: "Assistant Professor", school: "Business", photo: "/images/faculty/cintan-vyas.jpg" },
  { name: "Prof. Delnaz Irani", role: "Faculty", school: "Liberal Arts", photo: "/images/faculty/delnaz-1.jpg" },
  { name: "Dr. Dinesh Modi", role: "Professor", school: "Sciences", photo: "/images/faculty/dinesh-1.jpg" },
  { name: "Prof. Disha Thaker", role: "Faculty", school: "Design", photo: "/images/faculty/disha-thaker.jpg" },
  { name: "Prof. Divyesh Joshi", role: "Faculty", school: "Engineering & Tech", photo: "/images/faculty/divyesh-1.jpg" },
  { name: "Dr. Gaurav Mehta", role: "Associate Professor", school: "Business", photo: "/images/faculty/gaurav-1.jpg" },
  { name: "Prof. Hetal Shah", role: "Faculty", school: "Sciences", photo: "/images/faculty/hetal-1.jpg" },
  { name: "Prof. Hitesh Vora", role: "Faculty", school: "Engineering & Tech", photo: "/images/faculty/hitesh-1.png" },
  { name: "Prof. Jaini Desai", role: "Faculty", school: "Business", photo: "/images/faculty/jaini-1.jpg" },
  { name: "Prof. Janvi Mehta", role: "Faculty", school: "Design", photo: "/images/faculty/janvi-1.jpg" },
  { name: "Prof. Jaydeep Solanki", role: "Faculty", school: "Engineering & Tech", photo: "/images/faculty/jaydeep-1.jpg" },
  { name: "Prof. Jayesh Pandya", role: "Faculty", school: "Business", photo: "/images/faculty/jayesh-1.jpg" },
  { name: "Prof. Jigar Patel", role: "Faculty", school: "Sciences", photo: "/images/faculty/jigar-1.jpg" },
  { name: "Prof. Kartik Shah", role: "Faculty", school: "Engineering & Tech", photo: "/images/faculty/kartik-1.jpg" },
  { name: "Dr. Krishna Soni", role: "Director", school: "Sciences", photo: "/images/faculty/krishna-soni.jpg" },
  { name: "Prof. Manali Doshi", role: "Faculty", school: "Liberal Arts", photo: "/images/faculty/manali-1.jpg" },
  { name: "Dr. Meenaxi Patel", role: "Professor", school: "Sciences", photo: "/images/faculty/meenaxi-1.jpg" },
  { name: "Prof. Megha Shukla", role: "Faculty", school: "Design", photo: "/images/faculty/megha-1.jpg" },
  { name: "Prof. Minniee Trivedi", role: "Faculty", school: "Business", photo: "/images/faculty/minniee-1.jpg" },
  { name: "Prof. Mona Vyas", role: "Faculty", school: "Liberal Arts", photo: "/images/faculty/mona-1.jpg" },
  { name: "Prof. Niki Patel", role: "Faculty", school: "Sciences", photo: "/images/faculty/niki-1.jpg" },
  { name: "Prof. Niku Bhatt", role: "Faculty", school: "Business", photo: "/images/faculty/niku-1.jpg" },
  { name: "Prof. Nil Vora", role: "Faculty", school: "Engineering & Tech", photo: "/images/faculty/nil-1.jpg" },
  { name: "Prof. Nilesh Joshi", role: "Faculty", school: "Sciences", photo: "/images/faculty/nilesh-1.jpg" },
  { name: "Prof. Nirali Mehta", role: "Faculty", school: "Design", photo: "/images/faculty/nirali-1.jpg" },
  { name: "Prof. Parag Dave", role: "Faculty", school: "Engineering & Tech", photo: "/images/faculty/parag-1.png" },
  { name: "Prof. Parth Prajapati", role: "Faculty", school: "Business", photo: "/images/faculty/parth-praajapati.jpg" },
  { name: "Prof. Parth Raval", role: "Faculty", school: "Sciences", photo: "/images/faculty/parth-raval.jpg" },
  { name: "Prof. Parth Ruparelia", role: "Faculty", school: "Engineering & Tech", photo: "/images/faculty/parth-ruparelia.jpg" },
  { name: "Prof. Pavan Acharya", role: "Faculty", school: "Business", photo: "/images/faculty/pavan-1.jpg" },
  { name: "Prof. Purvi Trivedi", role: "Faculty", school: "Liberal Arts", photo: "/images/faculty/purvi-1.jpg" },
  { name: "Prof. Pushpa Vyas", role: "Faculty", school: "Sciences", photo: "/images/faculty/pushpa-1.jpg" },
  { name: "Dr. Rajesh Pandya", role: "Professor", school: "Business", photo: "/images/faculty/rajesh-1.jpg" },
  { name: "Prof. Rima Joshi", role: "Faculty", school: "Design", photo: "/images/faculty/rima-1.jpg" },
  { name: "Prof. Sanjana Mehta", role: "Faculty", school: "Sciences", photo: "/images/faculty/sanjana-1.jpg" },
  { name: "Prof. Sanjay Patel", role: "Faculty", school: "Engineering & Tech", photo: "/images/faculty/sanjay-1.png" },
  { name: "Prof. Shayon Chakraborty", role: "Faculty", school: "Liberal Arts", photo: "/images/faculty/shayon-chakraborthy.jpg" },
  { name: "Prof. Shreya Shah", role: "Faculty", school: "Sciences", photo: "/images/faculty/shreya-1.jpg" },
  { name: "Prof. Shreyas Joshi", role: "Faculty", school: "Business", photo: "/images/faculty/shreyas-1.jpg" },
  { name: "Prof. Shrusti Raval", role: "Faculty", school: "Design", photo: "/images/faculty/shrusti-raval.jpg" },
  { name: "Prof. Stavan Doshi", role: "Faculty", school: "Engineering & Tech", photo: "/images/faculty/stavan-doshi.jpg" },
  { name: "Prof. Suganya R.", role: "Faculty", school: "Sciences", photo: "/images/faculty/suganya-1.jpg" },
  { name: "Prof. Sumit Patel", role: "Faculty", school: "Business", photo: "/images/faculty/sumit-1.jpg" },
  { name: "Prof. Sumit Khurana", role: "Faculty", school: "Engineering & Tech", photo: "/images/faculty/sumit-khurana.jpg" },
  { name: "Prof. Urvi Shah", role: "Faculty", school: "Liberal Arts", photo: "/images/faculty/urvi-1.jpg" },
  { name: "Prof. Vaibhav Pandya", role: "Faculty", school: "Sciences", photo: "/images/faculty/vaibhav-1.jpg" },
  { name: "Prof. Vikas Mehta", role: "Faculty", school: "Engineering & Tech", photo: "/images/faculty/vikas-1.jpg" },
  { name: "Prof. Vish Patel", role: "Faculty", school: "Business", photo: "/images/faculty/vish-1.jpg" },
  { name: "Prof. Vishva Joshi", role: "Faculty", school: "Design", photo: "/images/faculty/vishva-1.jpg" },
  { name: "Prof. Vishvas Acharya", role: "Faculty", school: "Sciences", photo: "/images/faculty/vishvas-1.jpg" },
  { name: "Prof. Yatendra Singh", role: "Faculty", school: "Engineering & Tech", photo: "/images/faculty/yatendra.jpg" },
  { name: "Prof. Aayushi Gor", role: "Faculty", school: "Liberal Arts", photo: "/images/faculty/aayushi-gor.jpg" },
];

const filters = ["All", "Engineering & Tech", "Business", "Sciences", "Liberal Arts", "Design"];

export default function Faculty() {
  const [active, setActive] = useState("All");
  const [showAll, setShowAll] = useState(false);
  const filtered = active === "All" ? all : all.filter((m) => m.school === active);
  const list = showAll ? filtered : filtered.slice(0, 12);

  return (
    <section id="faculty" className="py-24 lg:py-32 bg-bone">
      <div className="mx-auto max-w-[1400px] container-pad">
        <div className="grid lg:grid-cols-12 gap-10 items-end mb-10 lg:mb-14">
          <div className="lg:col-span-7">
            <div className="pill">— Faculty</div>
            <h2 className="h-display text-4xl sm:text-5xl lg:text-7xl mt-6">
              People who have<br />
              <span className="italic text-saffron">done</span> the work.
            </h2>
          </div>
          <p className="lg:col-span-5 text-lg text-ink/70 leading-relaxed">
            Forty-plus faculty across our schools — drawn from academia,
            industry, and the practising bar. Every classroom has a working
            point of view.
          </p>
        </div>

        <div className="flex flex-wrap gap-2 mb-10">
          {filters.map((f) => (
            <button
              key={f}
              onClick={() => {
                setActive(f);
                setShowAll(false);
              }}
              className={`rounded-full px-4 py-2 text-sm font-medium transition-all duration-300 ${
                active === f
                  ? "bg-ink text-bone"
                  : "border border-ink/15 text-ink/70 hover:border-ink/40"
              }`}
            >
              {f}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-x-3 gap-y-6 sm:gap-x-4 sm:gap-y-8">
          {list.map((m, i) => (
            <article
              key={m.name}
              style={{ animationDelay: `${i * 30}ms` }}
              className="animate-fade-up group text-center"
            >
              <div className="aspect-square rounded-full overflow-hidden relative bg-ink/10 transition-transform duration-500 group-hover:-translate-y-1">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={m.photo}
                  alt={m.name}
                  loading="lazy"
                  className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 ring-1 ring-inset ring-ink/10 rounded-full" />
              </div>
              <div className="mt-4">
                <div className="font-display text-lg leading-tight">
                  {m.name}
                </div>
                <div className="text-[10px] tracking-[0.22em] uppercase text-ink/55 font-mono mt-1.5">
                  {m.role}
                </div>
                <div className="text-xs text-ink/65 mt-0.5">{m.school}</div>
              </div>
            </article>
          ))}
        </div>

        {filtered.length > 12 && (
          <div className="mt-12 text-center">
            <button
              onClick={() => setShowAll((v) => !v)}
              className="inline-flex items-center gap-3 text-sm font-medium text-ink/70 hover:text-saffron transition-colors"
            >
              <span className="h-px w-10 bg-ink/30" />
              {showAll
                ? "Collapse"
                : `Show all ${filtered.length} faculty`}
              <span className="h-px w-10 bg-ink/30" />
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
