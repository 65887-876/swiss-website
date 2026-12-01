import type { Metadata } from "next";
import { DM_Sans } from "next/font/google";
import "./globals.css";

const dmSans = DM_Sans({
  variable: "--font-dm-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "The Advisory Board | Accompagnement stratégique",
  description:
    "Accompagnement stratégique pour la croissance de votre entreprise. +120 entrepreneurs accompagnés en Suisse.",
  openGraph: {
    title: "The Advisory Board",
    description: "Conseils stratégiques sur mesure pour chefs d'entreprise suisses.",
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
    <html lang="fr" className={`${dmSans.variable} h-full`}>
      <body className="min-h-full font-sans">{children}</body>
    </html>
  );
}