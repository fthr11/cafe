import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Aroma — Modern Coffee Experience",
  description:
    "Aroma is a modern artisan cafe where every cup tells a story. Experience premium single-origin coffee, artisan pastries, and a warm, curated atmosphere in the heart of the city.",
  keywords: ["cafe", "coffee", "artisan", "specialty coffee", "modern cafe", "aroma"],
  openGraph: {
    title: "Aroma — Modern Coffee Experience",
    description:
      "Premium artisan cafe with specialty coffee, artisan pastries, and a warm atmosphere.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body style={{ fontFamily: "'DM Sans', system-ui, sans-serif" }}>
        {children}
      </body>
    </html>
  );
}
