import type { Metadata } from "next";
import { Cormorant_Garamond, Manrope } from "next/font/google";
import "./globals.css";

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
});

export const metadata: Metadata = {
  title: "The Advisory Board | Stratégie pour dirigeants suisses",
  description:
    "Trois experts, un conseil dédié, des décisions plus claires. Programme exclusif pour chefs d'entreprise en Suisse.",
  openGraph: {
    title: "The Advisory Board",
    description: "Accompagnement stratégique — 120+ entrepreneurs en Suisse.",
    locale: "fr_CH",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr" className={`${manrope.variable} ${cormorant.variable} h-full`}>
      <body className="min-h-full font-sans">{children}</body>
    </html>
  );
}