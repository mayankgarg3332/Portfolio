import type { Metadata } from "next";
import MinimalArchitectHome from "@/components/minimal-architect/MinimalArchitectHome";

export const metadata: Metadata = {
  title: "GALLERY.ARC | Architectural Portfolio",
  description:
    "An architectural practice dedicated to the precision of void and the narrative of light.",
};

export default function MinimalArchitectPage() {
  return <MinimalArchitectHome />;
}
