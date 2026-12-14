"use client";
import { useState } from "react";
import Reveal from "./Reveal";

type Project = { title: string; desc: string; tags: string[]; cat: string; emoji: string; bg: string };

const projects: Project[] = [
  { title: "Bloom Garden", desc: "Plant-care tracker with watering reminders and growth journals.", tags: ["React", "PWA"], cat: "Web", emoji: "🌻", bg: "from-[#c9e4a6] to-[#8fbf73]" },
  { title: "Trail Finder", desc: "Interactive map of hiking trails with difficulty and live weather.", tags: ["Next.js", "Maps"], cat: "Web", emoji: "🏔️", bg: "from-[#a8d8ea] to-[#5f9ea0]" },
  { title: "Seasons Gallery", desc: "A photo series capturing one valley across four seasons.", tags: ["Photography"], cat: "Photo", emoji: "🍂", bg: "from-[#f3d9a4] to-[#d38b4a]" },
  { title: "Rainforest UI Kit", desc: "An earthy, accessible design system with 120+ components.", tags: ["Figma", "Design"], cat: "Design", emoji: "🌴", bg: "from-[#b5e3c4] to-[#3f8f5f]" },
  { title: "Ocean Breath", desc: "Meditation app with tide-synced breathing exercises.", tags: ["React Native"], cat: "Design", emoji: "🌊", bg: "from-[#b3d4fc] to-[#3a7bd5]" },
  { title: "Night Sky Atlas", desc: "Long-exposure astrophotography from national parks.", tags: ["Photography"], cat: "Photo", emoji: "🌌", bg: "from-[#6a5acd] to-[#1b1f3b]" },
];

const cats = ["All", "Web", "Design", "Photo"];

export default function Projects() {
  const [active, setActive] = useState("All");
  const shown = projects.filter((p) => active === "All" || p.cat === active);

  return (
    <>
      <div className="mb-12 flex flex-wrap justify-center gap-3">
        {cats.map((c) => (
          <button
            key={c}
            onClick={() => setActive(c)}
            className={`rounded-full px-5 py-2 text-sm font-medium transition ${
              active === c ? "bg-pine text-sand shadow-lg" : "bg-white text-pine hover:bg-leaf/30"
            }`}
          >
            {c}
          </button>
        ))}
      </div>
      <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
        {shown.map((p, i) => (
          <Reveal key={p.title} delay={i * 100}>
            <article className="group h-full overflow-hidden rounded-3xl bg-white shadow-[0_10px_40px_rgba(15,36,25,.08)] transition duration-500 hover:-translate-y-2 hover:shadow-[0_20px_50px_rgba(15,36,25,.18)]">
              <div className={`relative flex h-48 items-center justify-center bg-gradient-to-br ${p.bg}`}>
                <span className="text-7xl transition duration-500 group-hover:scale-125 group-hover:rotate-6">{p.emoji}</span>
                <span className="absolute right-4 top-4 rounded-full bg-white/80 px-3 py-1 text-xs font-semibold text-pine">{p.cat}</span>
              </div>
              <div className="p-6">
                <h3 className="font-display text-2xl font-semibold">{p.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-pine/70">{p.desc}</p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {p.tags.map((t) => (
                    <span key={t} className="rounded-full bg-sand px-3 py-1 text-xs text-moss">{t}</span>
                  ))}
                </div>
                <a href="#" className="mt-5 inline-flex items-center gap-1 text-sm font-semibold text-moss group-hover:gap-3 transition-all">
                  View project →
                </a>
              </div>
            </article>
          </Reveal>
        ))}
      </div>
    </>
  );
}
