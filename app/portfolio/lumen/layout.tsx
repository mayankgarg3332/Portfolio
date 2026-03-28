import { Outfit, Playfair_Display } from "next/font/google";

const sans = Outfit({
  subsets: ["latin"],
  variable: "--font-lumen-sans",
  weight: ["300", "400", "500", "600", "700"],
});

const display = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-lumen-display",
  weight: ["400", "500", "600", "700"],
});

export default function LumenLayout({ children }: { children: React.ReactNode }) {
  return (
    <div
      className={`${sans.variable} ${display.variable} ${sans.className} bg-[#070708] text-zinc-100 antialiased`}
    >
      {children}
    </div>
  );
}
