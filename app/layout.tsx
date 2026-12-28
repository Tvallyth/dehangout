import type { Metadata, Viewport } from "next";
import { Fraunces, Instrument_Sans } from "next/font/google";
import SmoothScroll from "@/components/SmoothScroll";
import DelftPlate from "@/components/DelftPlate";
import Loader from "@/components/Loader";
import "./globals.css";

const fraunces = Fraunces({
  subsets: ["latin"],
  variable: "--font-fraunces",
  style: ["normal", "italic"],
  axes: ["opsz", "SOFT", "WONK"],
  display: "swap",
});

const instrumentSans = Instrument_Sans({
  subsets: ["latin"],
  variable: "--font-instrument",
  display: "swap",
});

const title = "De Windmolen — Negeri Kincir Angin";
const description =
  "Showcase poster elegan tentang Belanda: kincir angin Kinderdijk, tulip Keukenhof, kanal Amsterdam, dan Delft blue.";

export const metadata: Metadata = {
  metadataBase: new URL("https://by.stylish.my.id"),
  title,
  description,
  openGraph: {
    title,
    description,
    url: "https://by.stylish.my.id",
    siteName: "De Windmolen",
    locale: "id_ID",
    type: "website",
    images: [
      {
        url: "/og.jpg",
        width: 1200,
        height: 630,
        alt: "Kincir angin Kinderdijk saat senja di atas kanal — De Windmolen",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: ["/og.jpg"],
  },
};

/* viewport-fit=cover: env(safe-area-inset-*) yang dipakai pill bawah &
   caption benar-benar bekerja di HP ber-notch. theme-color menyatu
   dengan palet: cream di mode terang, navy Delft di mode gelap. */
export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f6efe1" },
    { media: "(prefers-color-scheme: dark)", color: "#0a2440" },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="id" className={`${fraunces.variable} ${instrumentSans.variable}`}>
      <body>
        <Loader />
        <SmoothScroll />
        <DelftPlate />
        {children}
      </body>
    </html>
  );
}
