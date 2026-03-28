import type { Metadata } from "next";
import LumenHome from "@/components/lumen/LumenHome";

export const metadata: Metadata = {
  title: "Lumen — Photography & visual stories",
  description:
    "Editorial photography and visual storytelling — film-inspired color and intimate portraiture.",
};

export default function LumenPage() {
  return <LumenHome />;
}
