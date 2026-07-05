import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";

const inter = localFont({
  src: [
    { path: "./fonts/inter-latin-400-normal.woff2", weight: "400", style: "normal" },
    { path: "./fonts/inter-latin-500-normal.woff2", weight: "500", style: "normal" },
    { path: "./fonts/inter-latin-600-normal.woff2", weight: "600", style: "normal" },
    { path: "./fonts/inter-latin-700-normal.woff2", weight: "700", style: "normal" },
    { path: "./fonts/inter-latin-800-normal.woff2", weight: "800", style: "normal" },
  ],
  variable: "--font-inter",
  display: "swap",
});

const bebas = localFont({
  src: [{ path: "./fonts/bebas-neue-latin-400-normal.woff2", weight: "400", style: "normal" }],
  variable: "--font-bebas",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://mnamoto.com.au"),
  title: "MNA Moto Supplies — Motorcycles, ATVs & Power Equipment · Hamilton VIC",
  description:
    "Hamilton's one-stop dealership for motorcycles, ATVs, UTVs and outdoor power equipment. Authorised CFMOTO, GASGAS & YCF dealer, with a trusted workshop and on-farm pickup across regional Victoria.",
  keywords: [
    "MNA Moto Supplies",
    "Hamilton Victoria motorcycles",
    "CFMOTO dealer",
    "GASGAS dealer",
    "YCF fun bikes",
    "ATV UTV Hamilton",
    "lawnmower service Hamilton",
    "on-farm motorcycle service",
  ],
  openGraph: {
    title: "MNA Moto Supplies — Hamilton, Victoria",
    description:
      "Motorcycles, ATVs, side-by-sides and outdoor power equipment. Local dealership and workshop with on-farm pickup.",
    url: "https://mnamoto.com.au",
    siteName: "MNA Moto Supplies",
    locale: "en_AU",
    type: "website",
    images: [{ url: "/photos/showroom-gasgas.jpg", width: 1290, height: 1279 }],
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en-AU" className={`${inter.variable} ${bebas.variable}`}>
      <body>
        <div className="tex" aria-hidden="true" />
        {children}
      </body>
    </html>
  );
}
