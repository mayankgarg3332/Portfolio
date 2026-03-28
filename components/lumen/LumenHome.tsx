"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import "./lumen.css";

const reveal = {
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-10%" },
  transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] as const },
};

const series = [
  {
    title: "Nocturne",
    tag: "Editorial",
    src: "/project1.jpg",
    span: "md:col-span-7",
  },
  {
    title: "Soft Geometry",
    tag: "Still life",
    src: "/project2.jpg",
    span: "md:col-span-5",
  },
  {
    title: "Coastal Haze",
    tag: "Landscape",
    src: "/project3.jpg",
    span: "md:col-span-5",
  },
  {
    title: "Studio Sessions",
    tag: "Portrait",
    src: "/project4.jpg",
    span: "md:col-span-7",
  },
];

export default function LumenHome() {
  return (
    <div className="lumen-root relative min-h-screen overflow-x-clip">
      <div
        className="pointer-events-none fixed inset-0 bg-[radial-gradient(ellipse_90%_60%_at_50%_-10%,rgba(212,175,122,0.12),transparent_55%)]"
        aria-hidden
      />
      <div
        className="pointer-events-none fixed bottom-0 left-1/2 h-[50vh] w-[120vw] -translate-x-1/2 bg-[radial-gradient(ellipse_at_center,rgba(120,80,200,0.08),transparent_65%)] blur-3xl"
        aria-hidden
      />

      <header className="relative z-20 border-b border-white/[0.06] bg-[#070708]/75 backdrop-blur-xl">
        <div className="mx-auto grid max-w-6xl grid-cols-3 items-center gap-2 px-4 py-4 sm:px-6 lg:px-8">
          <Link
            href="/"
            className="justify-self-start text-[10px] font-semibold uppercase tracking-[0.35em] text-amber-200/90 transition hover:text-amber-100"
          >
            ← Portfolios
          </Link>
          <p
            className="text-center text-lg tracking-[0.2em] sm:text-xl"
            style={{ fontFamily: "var(--font-lumen-display), ui-serif" }}
          >
            LUMEN
          </p>
          <div className="flex justify-end">
            <a
              href="#contact"
              className="text-[11px] font-medium uppercase tracking-[0.18em] text-zinc-400 transition hover:text-amber-200 sm:hidden"
            >
              Book
            </a>
            <nav className="hidden gap-8 text-[11px] font-medium uppercase tracking-[0.2em] text-zinc-400 sm:flex">
              <a className="transition hover:text-amber-200" href="#work">
                Work
              </a>
              <a className="transition hover:text-amber-200" href="#about">
                About
              </a>
              <a className="transition hover:text-amber-200" href="#contact">
                Book
              </a>
            </nav>
          </div>
        </div>
      </header>

      <section className="relative z-10 px-4 pb-20 pt-16 sm:px-6 sm:pb-28 sm:pt-24 lg:px-8">
        <div className="mx-auto max-w-4xl text-center">
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="text-[10px] font-semibold uppercase tracking-[0.45em] text-amber-300/80"
          >
            Photography & visual stories
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.06 }}
            className="mt-6 text-[clamp(2rem,5.5vw,3.5rem)] font-medium leading-[1.08] text-zinc-50"
            style={{ fontFamily: "var(--font-lumen-display), ui-serif" }}
          >
            Chasing light where
            <br />
            <span className="text-amber-200/95">silence</span> gets loud.
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.12 }}
            className="mx-auto mt-6 max-w-lg text-sm leading-relaxed text-zinc-400 sm:text-base"
          >
            Editorial frames for brands, artists, and quiet rebels. Film-inspired
            color, slow pacing, and detail you can almost touch.
          </motion.p>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.25 }}
            className="mt-10 flex flex-wrap items-center justify-center gap-4"
          >
            <a
              href="#work"
              className="rounded-full border border-amber-400/35 bg-amber-400/10 px-6 py-2.5 text-[11px] font-semibold uppercase tracking-[0.2em] text-amber-100 transition hover:bg-amber-400/20"
            >
              View series
            </a>
            <a
              href="#contact"
              className="text-[11px] font-medium uppercase tracking-[0.18em] text-zinc-500 underline-offset-4 transition hover:text-zinc-300 hover:underline"
            >
              Availability 2026
            </a>
          </motion.div>
        </div>
      </section>

      <section id="work" className="relative z-10 px-4 pb-20 sm:px-6 lg:px-8">
        <motion.div
          className="mx-auto max-w-6xl"
          {...reveal}
        >
          <div className="mb-10 flex flex-col gap-3 sm:mb-14 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h2
                className="text-2xl text-zinc-50 sm:text-3xl"
                style={{ fontFamily: "var(--font-lumen-display), ui-serif" }}
              >
                Selected series
              </h2>
              <p className="mt-2 max-w-md text-sm text-zinc-500">
                A rotating edit of personal and commissioned work — fashion,
                landscape, and intimate portraiture.
              </p>
            </div>
            <p className="text-[10px] font-semibold uppercase tracking-[0.35em] text-zinc-600">
              Film · digital · hybrid
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-12 md:gap-7">
            {series.map((item) => (
              <motion.article
                key={item.title}
                className={`lumen-hover-lift group ${item.span} transition-transform duration-500 ease-out hover:-translate-y-1`}
                {...reveal}
              >
                <div className="relative aspect-[4/5] overflow-hidden rounded-2xl bg-zinc-900 ring-1 ring-white/[0.06] sm:aspect-[5/6]">
                  <Image
                    src={item.src}
                    alt=""
                    fill
                    className="object-cover transition duration-700 group-hover:scale-[1.03]"
                    sizes="(max-width: 768px) 100vw, 50vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />
                  <div className="absolute bottom-0 left-0 right-0 p-5 sm:p-6">
                    <span className="text-[10px] font-semibold uppercase tracking-[0.25em] text-amber-200/90">
                      {item.tag}
                    </span>
                    <h3
                      className="mt-2 text-xl text-white sm:text-2xl"
                      style={{ fontFamily: "var(--font-lumen-display), ui-serif" }}
                    >
                      {item.title}
                    </h3>
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        </motion.div>
      </section>

      <section
        id="about"
        className="relative z-10 border-y border-white/[0.06] bg-zinc-950/40 px-4 py-16 sm:px-6 sm:py-24 lg:px-8"
      >
        <motion.div
          className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-12 lg:grid-cols-2 lg:gap-16"
          {...reveal}
        >
          <div className="relative mx-auto aspect-[3/4] w-full max-w-md overflow-hidden rounded-2xl ring-1 ring-white/[0.08] lg:mx-0">
            <Image
              src="/profile.png"
              alt="Portrait of the photographer"
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 45vw"
            />
            <div className="absolute inset-0 bg-gradient-to-tr from-black/40 to-transparent" />
          </div>
          <div>
            <p className="text-[10px] font-semibold uppercase tracking-[0.35em] text-amber-300/80">
              About the practice
            </p>
            <h2
              className="mt-4 text-2xl leading-snug text-zinc-50 sm:text-3xl"
              style={{ fontFamily: "var(--font-lumen-display), ui-serif" }}
            >
              I work at the edge of documentary and dream — where a glance lasts
              longer than a sentence.
            </h2>
            <p className="mt-6 text-sm leading-relaxed text-zinc-400 sm:text-[0.95rem]">
              Based between Lisbon and Berlin, Lumen collaborates with magazines,
              independent labels, and musicians who care about mood as much as
              message. Every project starts with listening: to space, to skin
              tone, to the weather outside the window.
            </p>
            <ul className="mt-8 space-y-3 text-sm text-zinc-500">
              <li className="flex gap-3">
                <span className="text-amber-400/80">◆</span>
                Editorial & lookbooks
              </li>
              <li className="flex gap-3">
                <span className="text-amber-400/80">◆</span>
                Artist portraits & press kits
              </li>
              <li className="flex gap-3">
                <span className="text-amber-400/80">◆</span>
                Short visual essays for digital campaigns
              </li>
            </ul>
          </div>
        </motion.div>
      </section>

      <section className="relative z-10 px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
        <motion.div
          className="mx-auto max-w-6xl rounded-2xl border border-white/[0.07] bg-gradient-to-br from-zinc-900/80 to-zinc-950/90 px-6 py-10 text-center sm:px-12 sm:py-14"
          {...reveal}
        >
          <p className="text-[10px] font-semibold uppercase tracking-[0.35em] text-zinc-500">
            Recent collaborators
          </p>
          <p className="mx-auto mt-6 max-w-2xl text-sm leading-relaxed text-zinc-400 sm:text-base">
            Independent publishers · boutique labels · museum side-programs ·
            vinyl press photos · album art direction
          </p>
        </motion.div>
      </section>

      <section
        id="contact"
        className="relative z-10 px-4 pb-24 pt-4 sm:px-6 lg:px-8"
      >
        <motion.div
          className="mx-auto max-w-xl text-center"
          {...reveal}
        >
          <h2
            className="text-2xl text-zinc-50 sm:text-[1.75rem]"
            style={{ fontFamily: "var(--font-lumen-display), ui-serif" }}
          >
            Let&apos;s make something luminous.
          </h2>
          <p className="mt-4 text-sm text-zinc-500">
            Tell me about your timeline, city, and the feeling you want to keep
            in the frame.
          </p>
          <a
            href="mailto:hello@lumen.studio"
            className="mt-8 inline-flex min-h-[44px] items-center justify-center rounded-full bg-amber-200/90 px-8 text-sm font-semibold text-zinc-950 transition hover:bg-amber-100"
          >
            hello@lumen.studio
          </a>
          <p className="mt-6 text-[11px] uppercase tracking-[0.2em] text-zinc-600">
            Lisbon · Berlin · remote
          </p>
        </motion.div>
      </section>

      <footer className="relative z-10 border-t border-white/[0.06] px-4 py-10 sm:px-6 lg:px-8">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 text-[11px] text-zinc-600 sm:flex-row">
          <span style={{ fontFamily: "var(--font-lumen-display), ui-serif" }}>
            LUMEN
          </span>
          <p>© {new Date().getFullYear()} Lumen Visual Studio</p>
          <Link href="/" className="transition hover:text-amber-200/90">
            All portfolios
          </Link>
        </div>
      </footer>
    </div>
  );
}
