"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import "./fold.css";

const cases = [
  {
    title: "Ledger Flow",
    tag: "Fintech · UX",
    desc: "Onboarding that reduced drop-off in three sprints.",
    src: "/project1.jpg",
    className: "md:col-span-2 md:row-span-2",
    size: "tall" as const,
  },
  {
    title: "Atlas Mobile",
    tag: "Product · UI",
    desc: "Design system + ship-ready handoff.",
    src: "/project2.jpg",
    className: "md:col-span-1 md:col-start-3 md:row-start-1",
    size: "compact" as const,
  },
  {
    title: "Northwind",
    tag: "SaaS · Research",
    desc: "From interviews to interactive prototype.",
    src: "/project3.jpg",
    className: "md:col-span-1 md:col-start-3 md:row-start-2",
    size: "compact" as const,
  },
  {
    title: "Pulse Health",
    tag: "Healthcare · A11y",
    desc: "WCAG-first dashboard refresh.",
    src: "/project4.jpg",
    className: "md:col-span-3 md:row-start-3",
    size: "wide" as const,
  },
];

const steps = [
  {
    n: "01",
    title: "Discover",
    text: "Stakeholder syncs, jobs-to-be-done, and a map of the real constraints.",
  },
  {
    n: "02",
    title: "Design",
    text: "Flows, high-fidelity UI, and a tokenized system your devs can trust.",
  },
  {
    n: "03",
    title: "Ship",
    text: "Critique loops, QA with real users, and crisp documentation.",
  },
];

export default function FoldHome() {
  return (
    <div className="fold-root relative min-h-screen overflow-x-clip">
      <div
        className="pointer-events-none fixed inset-0 bg-[radial-gradient(ellipse_100%_80%_at_100%_-20%,rgba(67,56,202,0.09),transparent_50%)]"
        aria-hidden
      />

      <header className="relative z-20 border-b border-stone-200/80 bg-[#f4f2ee]/90 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-4 sm:px-6 lg:px-8">
          <Link
            href="/"
            className="text-[11px] font-semibold uppercase tracking-[0.2em] text-stone-500 transition hover:text-[#4338ca]"
          >
            ← Portfolios
          </Link>
          <p
            className="text-lg font-semibold tracking-tight text-stone-900 sm:text-xl"
            style={{ fontFamily: "var(--font-fold-display), ui-serif" }}
          >
            Fold
          </p>
          <nav className="flex items-center gap-5 text-[11px] font-semibold uppercase tracking-[0.18em] text-stone-500 sm:gap-8">
            <a className="transition hover:text-[#4338ca]" href="#work">
              Work
            </a>
            <a className="hidden transition hover:text-[#4338ca] sm:inline" href="#process">
              Process
            </a>
            <a className="transition hover:text-[#4338ca]" href="#contact">
              Contact
            </a>
          </nav>
        </div>
      </header>

      <section className="relative z-10 px-4 pb-16 pt-14 sm:px-6 sm:pb-20 sm:pt-20 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <motion.span
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-block rounded-full border border-[#4338ca]/20 bg-[#4338ca]/[0.06] px-3 py-1 text-[10px] font-bold uppercase tracking-[0.3em] text-[#4338ca]"
          >
            Product & UX design
          </motion.span>
          <motion.h1
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.05 }}
            className="mt-6 text-[clamp(1.85rem,4.5vw,3rem)] font-semibold leading-[1.12] text-stone-900"
            style={{ fontFamily: "var(--font-fold-display), ui-serif" }}
          >
            Interfaces that feel inevitable.
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="mx-auto mt-5 max-w-xl text-sm leading-relaxed text-stone-600 sm:text-base"
          >
            I help teams ship coherent products — research, UI systems, and the
            messy middle between Figma and production.
          </motion.p>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.18 }}
            className="mt-8 flex flex-wrap items-center justify-center gap-2"
          >
            {["Design systems", "Prototyping", "Design ops"].map((t) => (
              <span
                key={t}
                className="rounded-full bg-white/80 px-3 py-1.5 text-[11px] font-medium text-stone-600 shadow-sm ring-1 ring-stone-200/80"
              >
                {t}
              </span>
            ))}
          </motion.div>
        </div>
      </section>

      <section id="work" className="relative z-10 px-4 pb-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-6xl">
          <div className="mb-8 flex flex-col gap-2 sm:mb-10 sm:flex-row sm:items-end sm:justify-between">
            <h2
              className="text-2xl text-stone-900 sm:text-3xl"
              style={{ fontFamily: "var(--font-fold-display), ui-serif" }}
            >
              Case studies
            </h2>
            <p className="max-w-sm text-sm text-stone-500">
              A sample of product work — strategy, craft, and measurable outcomes.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-3 md:gap-5">
            {cases.map((c, i) => (
              <motion.article
                key={c.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-8%" }}
                transition={{ delay: i * 0.05, duration: 0.45 }}
                className={`fold-bento-card group relative overflow-hidden rounded-2xl bg-white ring-1 ring-stone-200/90 ${c.className}`}
              >
                <div
                  className={`relative w-full overflow-hidden ${
                    c.size === "tall"
                      ? "aspect-[4/5] min-h-[280px] md:min-h-[360px]"
                      : c.size === "wide"
                        ? "aspect-[21/9] min-h-[200px] md:min-h-[220px]"
                        : "aspect-[16/11] min-h-[180px] md:h-44 md:min-h-0"
                  }`}
                >
                  <Image
                    src={c.src}
                    alt=""
                    fill
                    className="object-cover transition duration-500 group-hover:scale-[1.03]"
                    sizes="(max-width: 768px) 100vw, 33vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-stone-900/75 via-stone-900/10 to-transparent md:from-stone-900/65" />
                </div>
                <div className="absolute bottom-0 left-0 right-0 p-5 sm:p-6">
                  <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-white/85">
                    {c.tag}
                  </span>
                  <h3
                    className="mt-1 text-lg font-semibold text-white sm:text-xl"
                    style={{ fontFamily: "var(--font-fold-display), ui-serif" }}
                  >
                    {c.title}
                  </h3>
                  <p className="mt-2 max-w-md text-sm text-white/80">{c.desc}</p>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      <section
        id="process"
        className="relative z-10 border-y border-stone-200/90 bg-white/60 px-4 py-16 sm:px-6 sm:py-20 lg:px-8"
      >
        <div className="mx-auto max-w-6xl">
          <h2
            className="text-center text-2xl text-stone-900 sm:text-3xl"
            style={{ fontFamily: "var(--font-fold-display), ui-serif" }}
          >
            How we work
          </h2>
          <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-3 md:gap-10">
            {steps.map((s) => (
              <motion.div
                key={s.n}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="rounded-2xl border border-stone-200/80 bg-[#faf9f7] p-6 shadow-sm"
              >
                <span className="text-3xl font-bold text-[#4338ca]/30">
                  {s.n}
                </span>
                <h3 className="mt-3 text-lg font-bold text-stone-900">
                  {s.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-stone-600">
                  {s.text}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="relative z-10 px-4 py-14 sm:px-6 lg:px-8">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-6 rounded-2xl bg-stone-900 px-6 py-10 text-center sm:flex-row sm:text-left md:px-12">
          <div className="flex items-center gap-4">
            <div className="relative h-14 w-14 shrink-0 overflow-hidden rounded-full ring-2 ring-white/20">
              <Image
                src="/testimonial1.jpg"
                alt=""
                fill
                className="object-cover"
              />
            </div>
            <div>
              <p className="text-sm font-semibold text-white">
                “Fold turned ambiguity into a roadmap we could actually build.”
              </p>
              <p className="mt-1 text-xs text-stone-400">
                — Product lead, Series B SaaS
              </p>
            </div>
          </div>
          <div className="flex flex-wrap justify-center gap-2 sm:justify-end">
            {["Figma", "FigJam", "React", "Tokens", "User testing"].map((t) => (
              <span
                key={t}
                className="rounded-full bg-white/10 px-3 py-1 text-[10px] font-semibold uppercase tracking-wider text-stone-300"
              >
                {t}
              </span>
            ))}
          </div>
        </div>
      </section>

      <section id="contact" className="relative z-10 px-4 pb-24 pt-4 sm:px-6 lg:px-8">
        <motion.div
          className="mx-auto max-w-lg text-center"
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <h2
            className="text-2xl text-stone-900 sm:text-[1.65rem]"
            style={{ fontFamily: "var(--font-fold-display), ui-serif" }}
          >
            Let&apos;s shape the next release.
          </h2>
          <p className="mt-3 text-sm text-stone-600">
            New projects for Q2–Q3. Tell me about your users and your deadline.
          </p>
          <a
            href="mailto:hello@fold.studio"
            className="mt-8 inline-flex min-h-[44px] items-center justify-center rounded-full bg-[#4338ca] px-8 text-sm font-semibold text-white shadow-lg shadow-indigo-900/20 transition hover:bg-[#3730a3]"
          >
            hello@fold.studio
          </a>
        </motion.div>
      </section>

      <footer className="relative z-10 border-t border-stone-200/90 px-4 py-10 sm:px-6 lg:px-8">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 text-[11px] text-stone-500 sm:flex-row">
          <span
            className="font-semibold text-stone-800"
            style={{ fontFamily: "var(--font-fold-display), ui-serif" }}
          >
            Fold
          </span>
          <p>© {new Date().getFullYear()} Fold Product Studio</p>
          <Link href="/" className="font-medium transition hover:text-[#4338ca]">
            All portfolios
          </Link>
        </div>
      </footer>
    </div>
  );
}
