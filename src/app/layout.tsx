import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";
import { SketchFilter } from "@/components/SectorSketch";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { proOpen } from "@/lib/billing";

// The fonts live in the repo (./fonts, Latin subset, OFL licence): downloading
// them from Google in every build made some deployments fail.
const geistSans = localFont({
  variable: "--font-geist-sans",
  src: "./fonts/geist.woff2",
  weight: "100 900",
});

const geistMono = localFont({
  variable: "--font-geist-mono",
  src: "./fonts/geist-mono.woff2",
  weight: "100 900",
});

// Cinematic serif for display headings (MasterClass-style)
const playfair = localFont({
  variable: "--font-playfair",
  src: [
    { path: "./fonts/playfair-display.woff2", weight: "400 900", style: "normal" },
    { path: "./fonts/playfair-display-italic.woff2", weight: "400 900", style: "italic" },
  ],
  adjustFontFallback: "Times New Roman",
});

export const metadata: Metadata = {
  title: {
    default: "aprendoingles.online | Inglés profesional especializado por sector",
    template: "%s | aprendoingles.online",
  },
  description:
    "Cursos de inglés especializados para profesionales: Business, Marketing, Sales, Tech, Finance, Legal, Medical y más. Aprende el inglés que tu carrera necesita.",
  metadataBase: new URL("https://aprendoingles.online"),
  openGraph: {
    type: "website",
    locale: "es_ES",
    siteName: "aprendoingles.online",
    title: "aprendoingles.online | Inglés profesional especializado por sector",
    description:
      "Más de 100 cursos de inglés especializados por sector profesional. Aprende el inglés exacto que tu carrera necesita.",
  },
  twitter: {
    card: "summary_large_image",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="es"
      data-theme="dark"
      suppressHydrationWarning
      className={`${geistSans.variable} ${geistMono.variable} ${playfair.variable} h-full antialiased`}
    >
      <head>
        {/* Apply saved theme before paint to avoid a flash */}
        <script
          dangerouslySetInnerHTML={{
            __html:
              "(function(){try{var t=localStorage.getItem('theme');if(t==='light'||t==='dark'){document.documentElement.setAttribute('data-theme',t);}}catch(e){}})();",
          }}
        />
      </head>
      <body className="min-h-full flex flex-col">
        <SketchFilter />
        <Navbar showPricing={proOpen()} />
        <main className="flex-1">{children}</main>
        <Footer showPricing={proOpen()} />
      </body>
    </html>
  );
}
