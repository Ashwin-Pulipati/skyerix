import type { Metadata, Viewport } from "next";
import { Andika, Nunito, Poppins } from "next/font/google";
import { Footer } from "@/components/layout/footer";
import { Header } from "@/components/layout/header";
import { Scroller } from "@/components/layout/scroller";
import { Toaster } from "@/components/ui/sonner";
import "./globals.css";
import { Providers } from "./providers";

const andika = Andika({
  variable: "--font-andika",
  subsets: ["latin"],
  weight: "400",
  display: "swap",
});

const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  display: "swap",
});

const nunito = Nunito({
  variable: "--font-nunito",
  subsets: ["latin"],
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
    { media: "(prefers-color-scheme: dark)", color: "#0a0a0a" },
  ],
};

export const metadata: Metadata = {
  metadataBase: new URL("https://skyerix.vercel.app"),
  title: {
    default: "Skyerix",
    template: "%s - Skyerix",
  },
  description:
    "A comprehensive web application for real-time weather updates and forecasts.",
  keywords: [
    "Weather",
    "Forecast",
    "Real-time weather",
    "Weather app",
    "Next.js",
    "React",
    "TypeScript",
    "OpenWeatherMap",
    "Geolocation",
  ],
  authors: [
    { name: "Ashwin Pulipati", url: "https://github.com/Ashwin-Pulipati" },
  ],
  creator: "Ashwin Pulipati",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "/",
    title: "Skyerix",
    description:
      "A comprehensive web application for real-time weather updates and forecasts.",
    siteName: "Skyerix",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${andika.variable} ${poppins.variable} ${nunito.variable} font-sans antialiased`}
      >
        <a
          href="#main-content"
          className="sr-only z-60 rounded-md bg-primary px-4 py-2 text-primary-foreground focus:not-sr-only focus:fixed focus:top-2 focus:left-2"
        >
          Skip to main content
        </a>
        <Providers>
          <div className="flex min-h-dvh flex-col bg-page-gradient">
            <Header />
            <main
              id="main-content"
              tabIndex={-1}
              className="container mx-auto w-full max-w-7xl flex-1 px-4 py-8 outline-none"
            >
              {children}
            </main>
            <Footer />
          </div>
          <Scroller />
          <Toaster position="top-right" richColors closeButton />
        </Providers>
      </body>
    </html>
  );
}
