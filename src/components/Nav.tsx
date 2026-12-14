"use client";
import { useEffect, useState } from "react";

const links = ["About", "Skills", "Projects", "Journey", "Contact"];

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        scrolled ? "bg-forest/80 py-3 shadow-lg backdrop-blur-md" : "py-6"
      }`}
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6">
        <a href="#top" className="font-display text-xl font-semibold text-sand">
          🍃 Your Name
        </a>
        <ul className="hidden gap-8 md:flex">
          {links.map((l) => (
            <li key={l}>
              <a
                href={`#${l.toLowerCase()}`}
                className="group relative text-sm tracking-wide text-sand/90 hover:text-leaf"
              >
                {l}
                <span className="absolute -bottom-1 left-0 h-px w-0 bg-leaf transition-all group-hover:w-full" />
              </a>
            </li>
          ))}
        </ul>
        <button
          aria-label="Toggle menu"
          className="text-2xl text-sand md:hidden"
          onClick={() => setOpen((o) => !o)}
        >
          {open ? "✕" : "☰"}
        </button>
      </div>
      {open && (
        <ul className="mt-3 flex flex-col gap-4 bg-forest/95 px-6 py-6 md:hidden">
          {links.map((l) => (
            <li key={l}>
              <a href={`#${l.toLowerCase()}`} onClick={() => setOpen(false)} className="text-sand">
                {l}
              </a>
            </li>
          ))}
        </ul>
      )}
    </nav>
  );
}
