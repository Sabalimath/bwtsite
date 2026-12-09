import type { Metadata } from "next";
import { Plus_Jakarta_Sans, Inter } from "next/font/google";
import "./globals.css";

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
  weight: ["400", "500", "600", "700", "800"],
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-body",
  display: "swap",
  weight: ["400", "500", "600"],
});

export const metadata: Metadata = {
  title: {
    default: "BWT — Beninese Women In Tech",
    template: "%s | BWT",
  },
  description:
    "Visibilité, réseau et opportunités pour les femmes béninoises dans la technologie.",
  keywords: ["Bénin", "femmes", "tech", "technologie", "Afrique", "BWT"],
  authors: [{ name: "Beninese Women In Tech" }],
  creator: "BWT",
  openGraph: {
    type: "website",
    locale: "fr_FR",
    url: process.env["NEXT_PUBLIC_SITE_URL"],
    siteName: "Beninese Women In Tech",
    title: "BWT — Beninese Women In Tech",
    description:
      "Visibilité, réseau et opportunités pour les femmes béninoises dans la technologie.",
  },
  twitter: {
    card: "summary_large_image",
    title: "BWT — Beninese Women In Tech",
    description:
      "Visibilité, réseau et opportunités pour les femmes béninoises dans la technologie.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="fr"
      className={`${plusJakartaSans.variable} ${inter.variable}`}
    >
      <body className="antialiased">{children}</body>
    </html>
  );
}
