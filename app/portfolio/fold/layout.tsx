import { Fraunces, Plus_Jakarta_Sans } from "next/font/google";

const sans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-fold-sans",
  weight: ["400", "500", "600", "700", "800"],
});

const display = Fraunces({
  subsets: ["latin"],
  variable: "--font-fold-display",
  weight: ["500", "600", "700", "800"],
});

export default function FoldLayout({ children }: { children: React.ReactNode }) {
  return (
    <div
      className={`${sans.variable} ${display.variable} ${sans.className} bg-[#f4f2ee] text-[#1c1917] antialiased`}
    >
      {children}
    </div>
  );
}
