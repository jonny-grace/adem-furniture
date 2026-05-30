import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Adem Bilisuma Furniture - Luxurious Majlis Designs",
  description:
    "Experience the finest Ethiopian craftsmanship with our unique and high-quality Majlis furniture. Custom designs that blend tradition with modern luxury.",
  keywords: [
    "Luxury Majlis furniture",
    "Ethiopian furniture",
    "custom furniture",
    "traditional seating",
    "Adem Bilisuma",
    "premium furniture",
  ],
  authors: [{ name: "Adem Bilisuma Furniture" }],
  openGraph: {
    title: "Adem Bilisuma Furniture - Luxurious Majlis Designs",
    description:
      "Experience the finest Ethiopian craftsmanship with our unique Majlis furniture.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${inter.variable} ${playfair.variable}`}>
      <body className={inter.className}>{children}</body>
    </html>
  );
}
