import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { Analytics } from "@vercel/analytics/react";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://mafibrosdesigns.art"),
  title: "MAFI BROS DESIGNS | Streetwear & Design Studio",
  description:
    "Premium streetwear and custom designs by MAFI BROS DESIGNS. Built for bold style, clean aesthetics, and modern culture.",

  openGraph: {
    title: "MAFI BROS DESIGNS",
    description:
      "Premium streetwear and custom designs by MAFI BROS DESIGNS.",
    url: "https://mafibrosdesigns.art",
    siteName: "MAFI BROS DESIGNS",
    images: [
      {
        url: "/og-image.jpg", // we'll create this next 👀
        width: 1200,
        height: 630,
      },
    ],
    locale: "en_NZ",
    type: "website",
  },
};
export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
        <Analytics />
      </body>
    </html>
  );
}