import type { Metadata } from "next";
import { Bodoni_Moda, Outfit, Rubik } from "next/font/google";
import "./globals.css";

const bodoni = Bodoni_Moda({
  variable: "--font-bodoni",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
});

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
  weight: ["200", "300", "400", "500"],
});

const arabic = Rubik({
  subsets: ["latin", "arabic"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-ar",
  display: "swap",
});

export const metadata: Metadata = {
  title: "VESPER — The Masterpiece | Calibre IX Automatic",
  description:
    "Three hundred and nineteen components. Forty-two jewels. One heartbeat. Scroll to assemble the Vesper Masterpiece — an open-heart automatic, built by a single hand.",
};

/* Apply the saved language before first paint so Arabic visitors never
   see the page flash in English. Mirrors the choice in src/i18n.ts. */
const LANG_SCRIPT = `(function(){try{var l=localStorage.getItem("vesper-lang");if(l==="ar"){document.documentElement.lang="ar";document.documentElement.dir="rtl";}}catch(e){}})();`;

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      className={`${bodoni.variable} ${outfit.variable} ${arabic.variable} h-full antialiased`}
    >
      <body className="min-h-full bg-obsidian text-porcelain font-vesper-sans">
        <script dangerouslySetInnerHTML={{ __html: LANG_SCRIPT }} />
        {children}
      </body>
    </html>
  );
}
