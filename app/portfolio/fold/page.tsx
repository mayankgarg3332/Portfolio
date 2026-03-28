import type { Metadata } from "next";
import FoldHome from "@/components/fold/FoldHome";

export const metadata: Metadata = {
  title: "Fold — Product & UX design",
  description:
    "Product and UX design portfolio — case studies, process, and systems for digital teams.",
};

export default function FoldPage() {
  return <FoldHome />;
}
