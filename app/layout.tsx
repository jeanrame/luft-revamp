import type { Metadata } from "next";
import { Space_Grotesk } from "next/font/google";
import localFont from "next/font/local";
import { SiteChrome } from "@/components/site-chrome";
import { loadNav, loadSections, loadSettings } from "@/lib/public-content";
import "./globals.css";

const grotesk = Space_Grotesk({
  variable: "--font-grotesk",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
});

const fraunces = localFont({
  src: "./fonts/Fraunces_72pt_Soft-Light.ttf",
  variable: "--font-fraunces",
  weight: "300",
  display: "swap",
});

export const instant = false;

export const metadata: Metadata = {
  title: {
    default: "Luft Acoustic Solutions",
    template: "%s · Luft",
  },
  description:
    "Soluciones acústicas de fibra de poliéster con PET reciclado. Paneles, baffles, nubes y plafones fabricados en Ciudad de México.",
};

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const [nav, settings, sections] = await Promise.all([loadNav(), loadSettings(), loadSections()]);
  return (
    <html lang="es" className={`${grotesk.variable} ${fraunces.variable} h-full`}>
      <body className="min-h-full bg-background text-foreground antialiased">
        <SiteChrome nav={nav} settings={settings} sections={sections}>
          {children}
        </SiteChrome>
      </body>
    </html>
  );
}
