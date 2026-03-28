import type { Metadata } from "next";
import {
  Navbar,
  Hero,
  About,
  Skills,
  Projects,
  Testimonials,
  Contact,
  Footer,
} from "@/components/developer";

export const metadata: Metadata = {
  title: "Portfolio — Full Stack Developer",
  description:
    "Professional portfolio website showcasing projects and skills",
};

export default function DeveloperPortfolioPage() {
  return (
    <main className="min-h-screen">
      <Navbar />
      <Hero />
      <About />
      <Skills />
      <Projects />
      <Testimonials />
      <Contact />
      <Footer />
    </main>
  );
}
