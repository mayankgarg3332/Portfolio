"use client";

import Link from "next/link";
import { motion } from "framer-motion";

const portfolios = [
  {
    id: "developer",
    title: "Developer portfolio",
    subtitle: "Full stack · projects · testimonials",
    href: "/portfolio/developer",
    available: true,
    description:
      "Interactive single-page layout with hero, skills, projects, and contact.",
  },
  {
    id: "minimal-architect",
    title: "GALLERY.ARC",
    subtitle: "Architectural portfolio · hero · works · stats",
    href: "/portfolio/minimal-architect",
    available: true,
    description:
      "GALLERY.ARC layout: hero, studio ethos, selected works, stats, and contact.",
  },
  {
    id: "lumen",
    title: "Lumen",
    subtitle: "Photography · editorial · visual stories",
    href: "/portfolio/lumen",
    available: true,
    description:
      "Dark cinematic theme: series grid, about, collaborators, and booking.",
  },
  {
    id: "fold",
    title: "Fold",
    subtitle: "Product & UX · case studies · systems",
    href: "/portfolio/fold",
    available: true,
    description:
      "Warm light theme: bento case studies, process, testimonial, and contact.",
  },
] as const;

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.08 },
  },
};

const item = {
  hidden: { opacity: 0, y: 16 },
  show: { opacity: 1, y: 0 },
};

export default function PortfolioHub() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-slate-100">
      <header className="border-b border-slate-200/80 bg-white/70 backdrop-blur-sm">
        <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-8">
          <motion.p
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-sm font-medium uppercase tracking-widest text-slate-500"
          >
            Portfolio suite
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.05 }}
            className="mt-2 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl"
          >
            Choose a portfolio experience
          </motion.h1>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.1 }}
            className="mt-3 max-w-2xl text-slate-600"
          >
            We offer four portfolio styles — developer, architecture,
            photography, and product design — each with its own layout and tone.
          </motion.p>
        </div>
      </header>

      <motion.section
        variants={container}
        initial="hidden"
        animate="show"
        className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16"
      >
        <ul className="grid gap-6 sm:grid-cols-2 lg:gap-8">
          {portfolios.map((p) => (
            <motion.li key={p.id} variants={item}>
              <Link
                href={p.href}
                className={`group flex h-full flex-col rounded-2xl border p-6 shadow-sm transition focus:outline-none focus-visible:ring-2 focus-visible:ring-slate-900 focus-visible:ring-offset-2 ${
                  p.available
                    ? "border-slate-200 bg-white hover:border-slate-300 hover:shadow-md"
                    : "border-dashed border-slate-300 bg-slate-50/80 hover:bg-slate-50"
                }`}
              >
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <h2 className="text-lg font-semibold text-slate-900 group-hover:text-slate-950">
                      {p.title}
                    </h2>
                    <p className="mt-1 text-sm text-slate-500">{p.subtitle}</p>
                  </div>
                  <span
                    className={`shrink-0 rounded-full px-2.5 py-1 text-xs font-medium ${
                      p.available
                        ? "bg-emerald-100 text-emerald-800"
                        : "bg-slate-200 text-slate-600"
                    }`}
                  >
                    {p.available ? "Live" : "Soon"}
                  </span>
                </div>
                <p className="mt-4 flex-1 text-sm leading-relaxed text-slate-600">
                  {p.description}
                </p>
                <span
                  className={`mt-6 inline-flex text-sm font-semibold ${
                    p.available
                      ? "text-slate-900 group-hover:underline"
                      : "text-slate-500"
                  }`}
                >
                  {p.available ? "Open portfolio →" : "View placeholder →"}
                </span>
              </Link>
            </motion.li>
          ))}
        </ul>
      </motion.section>
    </div>
  );
}
