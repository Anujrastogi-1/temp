"use client";
import { useEffect, useRef, useState } from "react";

const roles = ["Web Developer", "UI/UX Designer", "Nature Photographer", "Creative Thinker"];

// Deterministic pseudo-random so server and client render identically.
function seeded(i: number) {
  const x = Math.sin(i * 9301 + 49297) * 233280;
  return x - Math.floor(x);
}

const fireflies = Array.from({ length: 22 }, (_, i) => ({
  left: `${seeded(i) * 100}%`,
  top: `${20 + seeded(i + 50) * 60}%`,
  dx: `${(seeded(i + 100) - 0.5) * 120}px`,
  dy: `${(seeded(i + 150) - 0.5) * 120}px`,
  t: `${4 + seeded(i + 200) * 6}s`,
  delay: `${seeded(i + 250) * 5}s`,
}));

const stars = Array.from({ length: 60 }, (_, i) => {
  const size = seeded(i + 1000) > 0.85 ? 2 : 1;
  return { left: `${seeded(i + 600) * 100}%`, top: `${seeded(i + 700) * 45}%`, width: size, height: size };
});

const leaves = Array.from({ length: 10 }, (_, i) => ({
  left: `${seeded(i + 300) * 100}%`,
  t: `${10 + seeded(i + 350) * 10}s`,
  delay: `${seeded(i + 400) * 12}s`,
  sway: `${(seeded(i + 450) - 0.5) * 300}px`,
  emoji: ["🍃", "🍂", "🌿"][i % 3],
  size: `${14 + seeded(i + 500) * 14}px`,
}));

function useTyping(words: string[]) {
  const [text, setText] = useState("");
  const [idx, setIdx] = useState(0);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const word = words[idx % words.length];
    const done = !deleting && text === word;
    const empty = deleting && text === "";
    const delay = done ? 1600 : deleting ? 45 : 90;
    const id = setTimeout(() => {
      if (done) setDeleting(true);
      else if (empty) {
        setDeleting(false);
        setIdx((n) => n + 1);
      } else setText(word.slice(0, text.length + (deleting ? -1 : 1)));
    }, delay);
    return () => clearTimeout(id);
  }, [text, deleting, idx, words]);

  return text;
}

export default function Hero() {
  const typed = useTyping(roles);
  const ref = useRef<HTMLElement>(null);
  const [scroll, setScroll] = useState(0);
  const [mouse, setMouse] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const onScroll = () => setScroll(window.scrollY);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const onMove = (e: React.MouseEvent) => {
    const r = ref.current?.getBoundingClientRect();
    if (!r) return;
    setMouse({ x: (e.clientX - r.width / 2) / r.width, y: (e.clientY - r.height / 2) / r.height });
  };

  const layer = (depth: number) => ({
    transform: `translate3d(${mouse.x * depth * -30}px, ${scroll * depth * 0.35}px, 0)`,
  });

  return (
    <header
      id="top"
      ref={ref}
      onMouseMove={onMove}
      className="relative flex h-screen min-h-[640px] items-center justify-center overflow-hidden bg-gradient-to-b from-[#0b1d2e] via-[#2d4a52] to-[#e9a96b]"
    >
      {/* Stars */}
      <div className="absolute inset-0 opacity-60" style={layer(0.05)}>
        {stars.map((s, i) => (
          <span key={i} className="absolute rounded-full bg-white" style={s} />
        ))}
      </div>

      {/* Sun / moon */}
      <div
        className="absolute left-1/2 top-[52%] h-48 w-48 -translate-x-1/2 rounded-full bg-sun shadow-[0_0_120px_40px_rgba(255,207,112,.55)]"
        style={layer(0.15)}
      />

      {/* Mountain layers */}
      <svg className="absolute bottom-0 h-[70%] w-full" viewBox="0 0 1440 600" preserveAspectRatio="none" style={layer(0.2)}>
        <path fill="#3f5f63" d="M0 330 L180 210 L330 300 L520 150 L700 290 L880 180 L1060 290 L1260 170 L1440 260 V600 H0Z" />
      </svg>
      <svg className="absolute bottom-0 h-[60%] w-full" viewBox="0 0 1440 600" preserveAspectRatio="none" style={layer(0.4)}>
        <path fill="#2b4a3c" d="M0 380 L140 300 L300 370 L480 250 L660 380 L840 280 L1020 390 L1200 290 L1440 360 V600 H0Z" />
      </svg>

      {/* Content */}
      <div className="relative z-10 px-6 text-center" style={{ transform: `translateY(${scroll * 0.5}px)`, opacity: Math.max(0, 1 - scroll / 500) }}>
        <p className="mb-4 text-sm uppercase tracking-[0.4em] text-leaf">Welcome to my forest</p>
        <h1 className="font-display text-5xl font-semibold leading-tight text-sand md:text-7xl">
          Hi, I&apos;m <span className="italic text-sun">Your Name</span>
        </h1>
        <p className="mt-5 h-8 text-xl text-sand/90 md:text-2xl">
          {typed}
          <span className="caret">|</span>
        </p>
        <div className="mt-10 flex flex-wrap justify-center gap-4">
          <a href="#projects" className="rounded-full bg-leaf px-8 py-3 font-medium text-forest transition hover:-translate-y-1 hover:shadow-[0_10px_30px_rgba(156,204,101,.5)]">
            Explore My Work
          </a>
          <a href="#contact" className="rounded-full border border-sand/60 px-8 py-3 font-medium text-sand backdrop-blur transition hover:-translate-y-1 hover:bg-sand/10">
            Get In Touch
          </a>
        </div>
      </div>

      {/* Front trees */}
      <svg className="absolute bottom-0 z-20 h-[38%] w-full" viewBox="0 0 1440 300" preserveAspectRatio="none" style={layer(0.7)}>
        <g fill="#0f2419">
          {Array.from({ length: 26 }, (_, i) => {
            const x = i * 58 + seeded(i + 800) * 30;
            const h = 120 + seeded(i + 900) * 140;
            return <path key={i} d={`M${x} 300 L${x + 26} ${300 - h} L${x + 52} 300Z`} />;
          })}
          <rect y="270" width="1440" height="30" />
        </g>
      </svg>

      {/* Fireflies & leaves */}
      <div className="pointer-events-none absolute inset-0 z-30">
        {fireflies.map((f, i) => (
          <span
            key={i}
            className="firefly"
            style={{ left: f.left, top: f.top, ["--dx" as string]: f.dx, ["--dy" as string]: f.dy, ["--t" as string]: f.t, animationDelay: f.delay }}
          />
        ))}
        {leaves.map((l, i) => (
          <span
            key={`l${i}`}
            className="leaf"
            style={{ left: l.left, fontSize: l.size, ["--t" as string]: l.t, ["--sway" as string]: l.sway, animationDelay: l.delay }}
          >
            {l.emoji}
          </span>
        ))}
      </div>

      <a href="#about" aria-label="Scroll down" className="absolute bottom-6 left-1/2 z-40 -translate-x-1/2 animate-bounce text-2xl text-sand">
        ↓
      </a>
    </header>
  );
}
