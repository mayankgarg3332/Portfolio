"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import "./gallery.css";

const IMG_STUDIO =
  "https://lh3.googleusercontent.com/aida-public/AB6AXuBZXKNftyPfem6PfFtoKmBC_-z3O2ikJp3Yrr3_W89gIJH_Y7OEVqeazwIKSFOULpw4e0GE7t8JDksW5A6FNvPNtmWK4LVAW-dOmLZNJiDnwNIRsxp0WqD4jITs9m3MkCepsKIwrOCNfqwPHuOMeo4yLxy6uhCAHDf2RkBvKRYux-tRzkUvrxlYl4EiDYX40IpxjDXr7IzRCNnqfMoitD7sdO3dAqXQVxBt9TxL3pAmocQkz2x16MiEWJVSvuWPibpeEZTTegfrCIE";
const IMG_OBSIDIAN =
  "https://lh3.googleusercontent.com/aida-public/AB6AXuDqXRyHVgPlqeceOO36fxvC0FJ4wNDhRkguWf0t2Z2oZ67OLvCsnrJYUNlYfdz7OsZBunW3F50QIuKh9sRRTMZXZjlKuL4mOa1RM1lI_4VsWPQD13JVo-nauZ7t9cc--ZhQnzjONmpg5bxjxyd5-3PYc3SmnfHrS3mAN0iU1CYZnIkKWrllwbNSYeXmWw7bEGCNW0ztKCP2GBjm5rHSpal070tieU_XZmKdymmOiq3ZOQIOxkvBPPJRd792lUFx6I8GB-IVqjo6Jf4";
const IMG_MONOLITH =
  "https://lh3.googleusercontent.com/aida-public/AB6AXuCggz7emmXR7K-zXQ57lh80_EHWtI4v6639B4Q3WBiORnPqS7AEVb6AxOJ9YMO4u0N9LqJFz1mMCoUnNXl_JXLWVr8vSY9K7k2-SDug991Pt_ORt4KWvwARptG163bSVMp_HlahUCRYBF_K0NmWGNJF51iLCY7FpyIxyZpVEIsQ1zL3Xv13PTaF2ID5lNvID7DZ4YQBVAC323-dxZPK7S6fRE1NerFv7zqhiyLNuWmYS7eM0JvrTug0O3QUCjcb19W2ImKxekUu2-g";
const IMG_GLASS =
  "https://lh3.googleusercontent.com/aida-public/AB6AXuB3aiCLX8sBRo2W7gFiPpQ-J-yohaYlS-ZGd3Xzpa-ygvhVuybBlnY_ilz_DUFTnVJxfCdj0w7RjQ0FQ-b4SmDV-m4NmWNrrkJ2N5nZhQlLHwkVO3g7l8-RF76Ncx0sa8OtAixirjk3tHNKr8LewWIqc76ObLmWI_0g3B48UIDE2VO3bcL8UdVnuhuRpcZtn8XGQjD7_USOS_FfqO7jK_P38RxdDpnpKsMoFW2yiPU0i1eJQRe61-beWzMJQ0KET6-Sh-KkZR8kJQg";

const navLinkClass =
  "rounded-md px-3 py-2 text-[11px] font-bold uppercase tracking-tighter transition-colors sm:text-xs md:text-[12px]";

const sectionView = {
  initial: { opacity: 0, y: 28 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-12% 0px" },
  transition: { duration: 0.65, ease: [0.22, 1, 0.36, 1] as const },
};

export default function MinimalArchitectHome() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <div
      className="gallery-arc font-body selection:bg-[#dce1ff] selection:text-[#001551] bg-[#f6f6f7] text-[#1a1c1c] antialiased"
      data-gallery-arc
    >
      <nav className="fixed top-0 z-50 w-full border-b border-zinc-200/60 bg-white/85 backdrop-blur-2xl supports-[backdrop-filter]:bg-white/70 dark:border-zinc-800/50 dark:bg-zinc-950/85">
        <div className="mx-auto flex w-full max-w-[1920px] items-center justify-between gap-3 px-4 py-4 sm:px-6 sm:py-5 lg:px-10">
          <div className="flex min-w-0 items-center gap-3 sm:gap-4">
            <button
              type="button"
              className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg text-zinc-900 transition-colors hover:bg-zinc-100 dark:text-zinc-50 dark:hover:bg-zinc-800 md:hidden"
              aria-expanded={mobileOpen}
              aria-controls="gallery-mobile-nav"
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
              onClick={() => setMobileOpen((o) => !o)}
            >
              <span className="material-symbols-outlined text-[22px]">
                {mobileOpen ? "close" : "menu"}
              </span>
            </button>
            <h1 className="truncate text-sm font-black uppercase tracking-[-0.05em] text-zinc-900 sm:text-base dark:text-zinc-50">
              GALLERY.ARC
            </h1>
          </div>

          <div className="hidden items-center gap-6 text-[12px] font-bold uppercase tracking-tighter md:flex lg:gap-10">
            <Link
              href="/"
              className={`${navLinkClass} text-zinc-500 hover:text-[#0041c8] dark:text-zinc-400`}
            >
              Portfolios
            </Link>
            <a
              className={`${navLinkClass} border-b-2 border-[#0041c8] pb-1 text-[#0041c8] dark:border-blue-500 dark:text-blue-400`}
              href="#works"
            >
              Archives
            </a>
            <a
              className={`${navLinkClass} text-zinc-500 hover:text-[#0041c8] dark:text-zinc-400`}
              href="#ethos"
            >
              Studio
            </a>
            <a
              className={`${navLinkClass} text-zinc-500 hover:text-[#0041c8] dark:text-zinc-400`}
              href="#contact"
            >
              Contact
            </a>
          </div>

          <div className="flex shrink-0 items-center gap-2 sm:gap-3">
            <Link
              href="/"
              className="rounded-lg px-3 py-2 text-[10px] font-bold uppercase tracking-wider text-zinc-500 transition-colors hover:bg-zinc-100 hover:text-[#0041c8] md:hidden"
            >
              Home
            </Link>
            <span
              className="material-symbols-outlined hidden text-zinc-900 sm:inline dark:text-zinc-50"
              aria-hidden
            >
              square
            </span>
          </div>
        </div>

        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              id="gallery-mobile-nav"
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              className="overflow-hidden border-t border-zinc-200/80 bg-white/95 backdrop-blur-xl md:hidden dark:border-zinc-800 dark:bg-zinc-950/95"
            >
              <div className="flex flex-col gap-1 px-4 py-4">
                <Link
                  href="/"
                  className="rounded-xl px-4 py-3 text-sm font-semibold text-zinc-800 hover:bg-zinc-100 dark:text-zinc-100 dark:hover:bg-zinc-800"
                  onClick={() => setMobileOpen(false)}
                >
                  Portfolios
                </Link>
                <a
                  href="#works"
                  className="rounded-xl px-4 py-3 text-sm font-semibold text-[#0041c8] hover:bg-blue-50 dark:hover:bg-blue-950/40"
                  onClick={() => setMobileOpen(false)}
                >
                  Archives
                </a>
                <a
                  href="#ethos"
                  className="rounded-xl px-4 py-3 text-sm font-semibold text-zinc-800 hover:bg-zinc-100 dark:text-zinc-100 dark:hover:bg-zinc-800"
                  onClick={() => setMobileOpen(false)}
                >
                  Studio
                </a>
                <a
                  href="#contact"
                  className="rounded-xl px-4 py-3 text-sm font-semibold text-zinc-800 hover:bg-zinc-100 dark:text-zinc-100 dark:hover:bg-zinc-800"
                  onClick={() => setMobileOpen(false)}
                >
                  Contact
                </a>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>

      <main className="pt-[4.5rem] sm:pt-24">
        {/* Hero */}
        <section className="relative overflow-hidden px-4 pb-16 pt-10 sm:px-6 sm:pb-24 sm:pt-14 md:px-12 md:pb-32 md:pt-20 lg:px-20">
          <div className="hero-grid-bg pointer-events-none absolute inset-0 opacity-70" />
          <div
            className="pointer-events-none absolute -left-20 top-0 h-[min(90vw,520px)] w-[min(90vw,520px)] rounded-full bg-[radial-gradient(circle_at_30%_30%,rgba(0,65,200,0.14),transparent_55%)] blur-2xl"
            aria-hidden
          />
          <div
            className="pointer-events-none absolute bottom-0 right-[-10%] h-[min(70vw,420px)] w-[min(70vw,420px)] rounded-full bg-[radial-gradient(circle_at_70%_70%,rgba(59,130,246,0.12),transparent_60%)] blur-3xl"
            aria-hidden
          />

          <div className="relative mx-auto grid max-w-[1440px] grid-cols-1 items-end gap-10 md:grid-cols-12 md:gap-8 lg:gap-12">
            <motion.div
              className="md:col-span-8"
              initial={{ opacity: 0, y: 32 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
            >
              <p className="mb-3 text-[10px] font-bold uppercase tracking-[0.4em] text-[#0041c8]/80 sm:mb-5 sm:text-[10px]">
                Architectural practice
              </p>
              <h2 className="text-[clamp(1.85rem,6.5vw,4.75rem)] font-bold leading-[0.95] tracking-[-0.04em] text-[#1a1c1c]">
                FORM <span className="italic text-[#0041c8]">AS</span>
                <br />
                DIALOGUE.
              </h2>
            </motion.div>
            <motion.div
              className="md:col-span-4 md:pb-2"
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.7,
                delay: 0.12,
                ease: [0.22, 1, 0.36, 1],
              }}
            >
              <div className="hidden h-px w-12 bg-gradient-to-r from-[#0041c8] to-transparent sm:block md:mb-6" />
              <p className="max-w-md text-sm leading-relaxed text-[#434656] sm:text-base md:max-w-xs">
                An architectural practice dedicated to the precision of void
                and the narrative of light. Based in the intersection of rigor
                and soul.
              </p>
            </motion.div>
          </div>
        </section>

        {/* Ethos */}
        <section
          id="ethos"
          className="relative border-y border-zinc-200/80 bg-gradient-to-b from-[#ececec] to-[#f0f0f1] px-4 py-16 sm:px-6 md:px-12 md:py-24 lg:px-20"
        >
          <motion.div
            className="mx-auto grid max-w-[1440px] grid-cols-1 items-center gap-12 md:grid-cols-2 md:gap-16 lg:gap-24"
            {...sectionView}
          >
            <div className="relative">
              <div className="lens-blur-container relative aspect-[3/4] overflow-hidden rounded-2xl bg-[#e2e2e2] shadow-[0_20px_60px_-20px_rgba(15,23,42,0.25)] ring-1 ring-black/5">
                <Image
                  src={IMG_STUDIO}
                  alt="Interior of a minimalist architectural studio with large concrete surfaces, soft natural light from skylights, and clean drafting tables"
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 100vw, 50vw"
                  priority
                />
              </div>

              <div className="mt-6 flex gap-4 md:hidden">
                <div className="flex min-h-[5.5rem] flex-1 flex-col justify-end rounded-xl bg-[#0041c8] p-5 shadow-lg shadow-blue-900/20">
                  <span className="text-2xl font-bold tracking-tighter text-white">
                    12.04
                  </span>
                  <span className="text-[10px] font-medium uppercase tracking-widest text-white/75">
                    Studio Inception
                  </span>
                </div>
              </div>

              <div className="absolute -bottom-10 -right-4 hidden h-56 w-56 flex-col justify-end rounded-2xl bg-[#0041c8] p-7 shadow-2xl shadow-blue-900/30 md:flex lg:-bottom-12 lg:-right-12 lg:h-64 lg:w-64">
                <span className="text-3xl font-bold tracking-tighter text-white">
                  12.04
                </span>
                <span className="text-xs font-medium uppercase tracking-widest text-white/70">
                  Studio Inception
                </span>
              </div>
            </div>

            <div className="space-y-8 sm:space-y-10 md:pt-4">
              <span className="inline-block text-xs font-bold uppercase tracking-[0.3em] text-[#0041c8]">
                Studio Ethos
              </span>
              <h3 className="text-[clamp(1.35rem,3vw,2.125rem)] font-bold leading-[1.15] tracking-tight">
                Architecture is the thoughtful making of space.
              </h3>
              <div className="space-y-4 leading-relaxed text-[#434656] sm:space-y-5 sm:text-[0.95rem] md:text-base">
                <p>
                  We believe that a building is not an object, but a series of
                  relationships between environment, user, and material. Our
                  methodology rejects the superfluous in favor of the essential.
                </p>
                <p>
                  Every line drawn is a commitment to longevity. We don&apos;t
                  build for the present moment; we build for the light that will
                  hit the wall fifty years from now.
                </p>
              </div>
              <div>
                <button
                  type="button"
                  className="group relative overflow-hidden rounded-full bg-gradient-to-r from-[#0041c8] to-[#2563eb] px-10 py-4 text-xs font-bold uppercase tracking-[0.2em] text-white shadow-lg shadow-blue-600/25 transition hover:shadow-xl hover:shadow-blue-600/35 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0041c8]"
                >
                  <span className="relative z-10">Read the Manifesto</span>
                  <span className="absolute inset-0 bg-gradient-to-r from-white/0 via-white/10 to-white/0 opacity-0 transition group-hover:opacity-100" />
                </button>
              </div>
            </div>
          </motion.div>
        </section>

        {/* Works */}
        <section
          id="works"
          className="px-4 py-16 sm:px-6 md:px-12 md:py-28 lg:px-20"
        >
          <motion.div
            className="mx-auto max-w-[1440px]"
            {...sectionView}
          >
            <div className="mb-14 flex flex-col gap-6 sm:mb-20 md:mb-24 md:flex-row md:items-end md:justify-between">
              <h2 className="text-[clamp(1.65rem,4.25vw,3rem)] font-bold uppercase leading-[0.98] tracking-tighter">
                Selected
                <br />
                Works
              </h2>
              <p className="max-w-md text-sm leading-relaxed text-[#434656] sm:text-base">
                A curation of residential and commercial structures where gravity
                meets grace.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-10 md:grid-cols-12 md:gap-8 lg:gap-12">
              <div className="work-card group cursor-pointer md:col-span-8">
                <div className="lens-blur-container relative aspect-video overflow-hidden rounded-2xl bg-[#ececec] shadow-sm ring-1 ring-black/[0.06]">
                  <Image
                    src={IMG_OBSIDIAN}
                    alt="Modern black monolithic house design at twilight with warm interior lighting reflecting on a dark pool surface"
                    fill
                    className="object-cover"
                    sizes="(max-width: 768px) 100vw, 66vw"
                  />
                  <div className="absolute left-4 top-4 sm:left-8 sm:top-8">
                    <span className="inline-flex rounded-full bg-[#0041c8] px-3 py-1 text-[9px] font-bold uppercase tracking-widest text-white sm:px-4 sm:text-[10px]">
                      Residential
                    </span>
                  </div>
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/25 via-transparent to-transparent opacity-60 transition group-hover:opacity-80" />
                </div>
                <div className="mt-6 flex items-start justify-between gap-4">
                  <div>
                    <h4 className="text-lg font-bold uppercase tracking-tight transition group-hover:text-[#0041c8] sm:text-xl">
                      The Obsidian Villa
                    </h4>
                    <p className="mt-1 text-sm text-[#434656]">
                      Reykjavík, Iceland — 2023
                    </p>
                  </div>
                  <span className="material-symbols-outlined shrink-0 text-2xl text-[#0041c8] transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5 sm:text-[1.65rem]">
                    north_east
                  </span>
                </div>
              </div>

              <div className="hidden min-h-[280px] flex-col justify-between rounded-2xl border border-zinc-200/80 bg-white/80 p-8 shadow-sm backdrop-blur-sm md:col-span-4 md:flex lg:min-h-[320px] lg:p-12">
                <span className="material-symbols-outlined text-3xl text-[#0041c8]">
                  architecture
                </span>
                <p className="text-[11px] font-medium uppercase leading-relaxed tracking-widest text-[#434656]">
                  &quot;Simplicity is the ultimate sophistication.&quot; — Leonardo
                  da Vinci
                </p>
              </div>

              <div className="rounded-2xl border border-dashed border-zinc-300/90 bg-gradient-to-br from-white to-zinc-50 p-6 md:col-span-12 md:hidden">
                <span className="material-symbols-outlined mb-3 text-2xl text-[#0041c8]">
                  architecture
                </span>
                <p className="text-[10px] font-medium uppercase leading-relaxed tracking-widest text-[#434656]">
                  &quot;Simplicity is the ultimate sophistication.&quot; — Leonardo
                  da Vinci
                </p>
              </div>

              <div className="work-card group cursor-pointer md:col-span-6">
                <div className="lens-blur-container relative aspect-[4/5] overflow-hidden rounded-2xl bg-[#ececec] shadow-sm ring-1 ring-black/[0.06]">
                  <Image
                    src={IMG_MONOLITH}
                    alt="Minimalist concrete art gallery exterior with sharp shadows and geometric window openings under a clear blue sky"
                    fill
                    className="object-cover"
                    sizes="(max-width: 768px) 100vw, 50vw"
                  />
                </div>
                <div className="mt-6">
                  <h4 className="text-lg font-bold uppercase tracking-tight transition group-hover:text-[#0041c8] sm:text-xl">
                    Monolith Gallery
                  </h4>
                  <p className="mt-1 text-sm text-[#434656]">
                    Berlin, DE — 2022
                  </p>
                </div>
              </div>

              <div className="work-card group cursor-pointer md:col-span-6 md:mt-16 lg:mt-24">
                <div className="lens-blur-container relative aspect-[4/5] overflow-hidden rounded-2xl bg-[#ececec] shadow-sm ring-1 ring-black/[0.06]">
                  <Image
                    src={IMG_GLASS}
                    alt="Ultra-modern office space with floor-to-ceiling glass walls, exposed steel beams, and minimalist white furniture"
                    fill
                    className="object-cover"
                    sizes="(max-width: 768px) 100vw, 50vw"
                  />
                </div>
                <div className="mt-6">
                  <h4 className="text-lg font-bold uppercase tracking-tight transition group-hover:text-[#0041c8] sm:text-xl">
                    The Glass Pavilion
                  </h4>
                  <p className="mt-1 text-sm text-[#434656]">
                    London, UK — 2024
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        </section>

        {/* Stats */}
        <section className="relative overflow-hidden bg-zinc-950 px-4 py-16 text-zinc-50 sm:px-6 md:px-12 md:py-28 lg:px-20">
          <div
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_80%_50%_at_50%_-20%,rgba(59,130,246,0.15),transparent_50%)]"
            aria-hidden
          />
          <div
            className="pointer-events-none absolute bottom-0 right-0 h-64 w-64 rounded-full bg-blue-500/10 blur-3xl"
            aria-hidden
          />
          <motion.div
            className="relative mx-auto grid max-w-[1440px] grid-cols-2 gap-x-6 gap-y-12 text-center sm:gap-8 md:grid-cols-4 md:gap-12"
            {...sectionView}
          >
            {[
              { n: "42", l: "Global Awards" },
              { n: "18", l: "Countries" },
              { n: "150", l: "Built Projects" },
              { n: "01", l: "Singular Vision" },
            ].map((s) => (
              <div key={s.l} className="space-y-3 sm:space-y-4">
                <span className="stat-num block text-[clamp(1.75rem,5vw,3.25rem)] font-black leading-none tracking-tighter text-blue-400 md:text-[clamp(2rem,4.5vw,3.75rem)]">
                  {s.n}
                </span>
                <span className="text-[8px] uppercase tracking-[0.26em] text-zinc-500 sm:text-[9px] sm:tracking-[0.28em]">
                  {s.l}
                </span>
              </div>
            ))}
          </motion.div>
        </section>

        {/* Contact */}
        <section
          id="contact"
          className="px-4 py-20 text-center sm:px-6 md:px-12 md:py-32 lg:px-20"
        >
          <motion.div
            className="mx-auto max-w-3xl space-y-10 sm:space-y-12"
            {...sectionView}
          >
            <h2 className="text-[clamp(1.45rem,3.6vw,2.65rem)] font-bold leading-[1.12] tracking-tighter">
              Ready to build the impossible?
            </h2>
            <div className="flex flex-col items-center justify-center gap-4">
              <a
                className="inline-flex min-h-[44px] items-center justify-center rounded-full border border-zinc-200 bg-white px-5 py-2.5 text-base font-medium text-[#1a1c1c] shadow-sm transition hover:border-[#0041c8]/40 hover:text-[#0041c8] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0041c8] sm:min-h-0 sm:rounded-none sm:border-0 sm:bg-transparent sm:px-0 sm:py-0 sm:text-lg sm:shadow-none md:border-b-2 md:border-[#c3c5d9]/40 md:pb-2 md:text-2xl"
                href="mailto:studio@galleryarc.com"
              >
                studio@galleryarc.com
              </a>
            </div>
            <p className="pt-4 text-[11px] uppercase tracking-[0.18em] text-[#434656] sm:pt-8 sm:text-xs">
              New York / Tokyo / Copenhagen
            </p>
          </motion.div>
        </section>
      </main>

      <footer className="w-full border-t border-zinc-200/80 bg-zinc-50/90 backdrop-blur-sm dark:border-zinc-800 dark:bg-zinc-900">
        <div className="mx-auto flex max-w-[1920px] flex-col items-center justify-between gap-8 px-4 py-12 sm:flex-row sm:px-8 sm:py-16 lg:px-12">
          <div className="font-bold text-zinc-900 dark:text-zinc-50">
            <span className="text-base font-black uppercase tracking-[-0.05em] sm:text-lg">
              GALLERY.ARC
            </span>
          </div>
          <nav className="flex flex-wrap items-center justify-center gap-x-8 gap-y-3 text-[10px] font-medium uppercase tracking-[0.2em] text-zinc-500 dark:text-zinc-400">
            <Link
              href="/"
              className="transition-all duration-300 hover:text-blue-700 dark:hover:text-blue-400"
            >
              Portfolios
            </Link>
            <a
              className="transition-all duration-300 hover:text-blue-700 dark:hover:text-blue-400"
              href="#works"
            >
              Archives
            </a>
            <a
              className="transition-all duration-300 hover:text-blue-700 dark:hover:text-blue-400"
              href="#ethos"
            >
              Studio
            </a>
            <a
              className="transition-all duration-300 hover:text-blue-700 dark:hover:text-blue-400"
              href="#contact"
            >
              Contact
            </a>
          </nav>
          <div className="text-center text-[10px] font-medium uppercase tracking-[0.2em] text-zinc-500 dark:text-zinc-400 sm:text-right">
            © 2024 Architectural Gallery. Built on Rigor.
          </div>
        </div>
      </footer>
    </div>
  );
}
