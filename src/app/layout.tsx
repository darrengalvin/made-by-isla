import type { Metadata } from "next";
import {
  Cormorant_Garamond,
  Quicksand,
  Caveat,
} from "next/font/google";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  variable: "--font-playfair",
  subsets: ["latin"],
  display: "swap",
  weight: ["300", "400", "500", "600", "700"],
});

const quicksand = Quicksand({
  variable: "--font-dm-sans",
  subsets: ["latin"],
  display: "swap",
  weight: ["300", "400", "500", "600", "700"],
});

const caveat = Caveat({
  variable: "--font-handwritten",
  subsets: ["latin"],
  display: "swap",
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "Made by Isla | Handmade Jewelry with Love",
  description:
    "Beautiful handmade bracelets, necklaces, and rings crafted with love by Isla using clay beads, crystal beads, and loom bands.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body
        className={`${cormorant.variable} ${quicksand.variable} ${caveat.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
