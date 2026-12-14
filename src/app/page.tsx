import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import Reveal from "@/components/Reveal";
import Projects from "@/components/Projects";

const stats = [
  { n: "5+", l: "Years Experience" },
  { n: "40+", l: "Projects Grown" },
  { n: "25", l: "Happy Clients" },
  { n: "∞", l: "Trails Hiked" },
];

const skills = [
  { name: "React / Next.js", level: 92 },
  { name: "TypeScript", level: 85 },
  { name: "UI/UX Design", level: 88 },
  { name: "Tailwind CSS", level: 90 },
  { name: "Node.js", level: 75 },
  { name: "Photography", level: 80 },
];

const tools = ["Figma", "Git", "Vercel", "Framer", "Lightroom", "Notion", "VS Code", "Firebase"];

const journey = [
  { year: "2025 — Now", role: "Senior Frontend Developer", place: "Evergreen Studio", text: "Leading design-system work and crafting immersive web experiences." },
  { year: "2022 — 2025", role: "UI/UX Designer", place: "Canopy Labs", text: "Designed products used by 200k+ people with a focus on calm interfaces." },
  { year: "2020 — 2022", role: "Freelance Developer", place: "Self-employed", text: "Built websites for local eco-brands, cafés and outdoor guides." },
  { year: "2016 — 2020", role: "B.Tech, Computer Science", place: "University of Nature", text: "Graduated with honours; founded the campus photography club." },
];

function Heading({ kicker, title }: { kicker: string; title: string }) {
  return (
    <Reveal className="mb-14 text-center">
      <p className="text-sm uppercase tracking-[0.35em] text-moss">{kicker}</p>
      <h2 className="mt-3 font-display text-4xl font-semibold md:text-5xl">{title}</h2>
      <div className="mx-auto mt-5 flex w-32 items-center gap-2 text-leaf">
        <span className="h-px flex-1 bg-leaf" />🌿<span className="h-px flex-1 bg-leaf" />
      </div>
    </Reveal>
  );
}

export default function Home() {
  return (
    <>
      <Nav />
      <Hero />

      <main>
        {/* About */}
        <section id="about" className="mx-auto max-w-6xl px-6 py-28">
          <Heading kicker="Rooted in purpose" title="About Me" />
          <div className="grid items-center gap-14 md:grid-cols-2">
            <Reveal>
              <div className="relative mx-auto aspect-square w-72 md:w-96">
                <div className="absolute inset-0 rotate-6 rounded-[40%_60%_55%_45%/50%_45%_55%_50%] bg-gradient-to-br from-leaf to-moss" />
                <div className="absolute inset-3 flex items-center justify-center rounded-[55%_45%_40%_60%/45%_55%_45%_55%] bg-pine text-[8rem] shadow-2xl">
                  🌲
                </div>
                <span className="absolute -right-2 top-6 rounded-2xl bg-white px-4 py-2 text-sm font-semibold shadow-lg">🌱 Open to work</span>
              </div>
            </Reveal>
            <Reveal delay={150}>
              <h3 className="font-display text-3xl font-semibold">Designing with the calm of a forest.</h3>
              <p className="mt-5 leading-relaxed text-pine/80">
                I&apos;m a designer and developer who believes great digital products grow like trees — from strong roots,
                patient care and plenty of light. I build fast, accessible and beautiful experiences that feel natural to use.
              </p>
              <p className="mt-4 leading-relaxed text-pine/80">
                When I&apos;m away from the screen you&apos;ll find me on mountain trails with a camera, or tending a small balcony garden.
              </p>
              <div className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-4">
                {stats.map((s) => (
                  <div key={s.l} className="rounded-2xl bg-white p-4 text-center shadow-sm">
                    <p className="font-display text-3xl font-semibold text-moss">{s.n}</p>
                    <p className="mt-1 text-xs text-pine/60">{s.l}</p>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>
        </section>

        {/* Skills */}
        <section id="skills" className="relative overflow-hidden bg-pine py-28 text-sand">
          <div className="pointer-events-none absolute -left-20 top-10 text-[16rem] opacity-5">🍃</div>
          <div className="pointer-events-none absolute -right-10 bottom-0 text-[14rem] opacity-5">🌿</div>
          <div className="relative mx-auto max-w-6xl px-6">
            <Reveal className="mb-14 text-center">
              <p className="text-sm uppercase tracking-[0.35em] text-leaf">What I grow</p>
              <h2 className="mt-3 font-display text-4xl font-semibold md:text-5xl">Skills &amp; Tools</h2>
            </Reveal>
            <div className="grid gap-x-16 gap-y-8 md:grid-cols-2">
              {skills.map((s, i) => (
                <Reveal key={s.name} delay={i * 80}>
                  <div className="mb-2 flex justify-between text-sm">
                    <span>{s.name}</span>
                    <span className="text-leaf">{s.level}%</span>
                  </div>
                  <div className="h-2 overflow-hidden rounded-full bg-sand/10">
                    <div className="h-full rounded-full bg-gradient-to-r from-moss to-leaf" style={{ width: `${s.level}%` }} />
                  </div>
                </Reveal>
              ))}
            </div>
            <Reveal className="mt-16 flex flex-wrap justify-center gap-3">
              {tools.map((t) => (
                <span key={t} className="rounded-full border border-leaf/40 px-5 py-2 text-sm transition hover:bg-leaf hover:text-forest">
                  {t}
                </span>
              ))}
            </Reveal>
          </div>
        </section>

        {/* Projects */}
        <section id="projects" className="mx-auto max-w-6xl px-6 py-28">
          <Heading kicker="Fruits of my work" title="Featured Projects" />
          <Projects />
        </section>

        {/* Journey */}
        <section id="journey" className="bg-gradient-to-b from-sand to-[#e6efd9] py-28">
          <div className="mx-auto max-w-4xl px-6">
            <Heading kicker="Growth rings" title="My Journey" />
            <ol className="relative border-l-2 border-dashed border-moss/40 pl-10">
              {journey.map((j, i) => (
                <Reveal key={j.role} delay={i * 100} className="mb-12 last:mb-0">
                  <li className="relative">
                    <span className="absolute -left-[3.15rem] top-1 flex h-8 w-8 items-center justify-center rounded-full bg-leaf text-sm shadow">🌱</span>
                    <p className="text-sm font-semibold text-moss">{j.year}</p>
                    <h3 className="mt-1 font-display text-2xl font-semibold">{j.role}</h3>
                    <p className="text-sm text-pine/60">{j.place}</p>
                    <p className="mt-2 text-pine/80">{j.text}</p>
                  </li>
                </Reveal>
              ))}
            </ol>
          </div>
        </section>

        {/* Contact */}
        <section id="contact" className="mx-auto max-w-6xl px-6 py-28">
          <Reveal>
            <div className="grid overflow-hidden rounded-[2.5rem] bg-forest text-sand shadow-2xl md:grid-cols-2">
              <div className="relative p-10 md:p-14">
                <p className="text-sm uppercase tracking-[0.35em] text-leaf">Let&apos;s connect</p>
                <h2 className="mt-3 font-display text-4xl font-semibold">Plant the seed of a new project.</h2>
                <p className="mt-5 text-sand/70">I&apos;m always happy to talk about ideas, collaborations or a good hiking trail.</p>
                <ul className="mt-8 space-y-3 text-sand/90">
                  <li>✉️ hello@example.com</li>
                  <li>📍 Somewhere near the mountains</li>
                </ul>
                <div className="mt-8 flex gap-3">
                  {["GitHub", "LinkedIn", "Instagram"].map((s) => (
                    <a key={s} href="#" className="rounded-full bg-sand/10 px-4 py-2 text-sm transition hover:bg-leaf hover:text-forest">
                      {s}
                    </a>
                  ))}
                </div>
                <div className="pointer-events-none absolute -bottom-10 -right-6 text-[9rem] opacity-10">🌳</div>
              </div>
              <form action="mailto:hello@example.com" method="post" encType="text/plain" className="space-y-4 bg-pine p-10 md:p-14">
                <input name="name" required placeholder="Your name" className="w-full rounded-xl bg-forest/60 px-5 py-3 outline-none ring-leaf placeholder:text-sand/40 focus:ring-2" />
                <input name="email" type="email" required placeholder="Your email" className="w-full rounded-xl bg-forest/60 px-5 py-3 outline-none ring-leaf placeholder:text-sand/40 focus:ring-2" />
                <textarea name="message" required rows={5} placeholder="Your message" className="w-full resize-none rounded-xl bg-forest/60 px-5 py-3 outline-none ring-leaf placeholder:text-sand/40 focus:ring-2" />
                <button className="w-full rounded-xl bg-leaf py-3 font-semibold text-forest transition hover:-translate-y-0.5 hover:shadow-[0_10px_30px_rgba(156,204,101,.4)]">
                  Send Message 🌱
                </button>
              </form>
            </div>
          </Reveal>
        </section>
      </main>

      <footer className="bg-forest py-10 text-center text-sm text-sand/60">
        © 2026 Your Name · Grown with 💚 and Next.js
      </footer>
    </>
  );
}
