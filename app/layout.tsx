import type { Metadata } from "next";
import { Fraunces, Space_Grotesk } from "next/font/google";
import { SiteChrome } from "@/components/site-chrome";
import { loadNav, loadSettings } from "@/lib/public-content";
import "./globals.css";

const grotesk = Space_Grotesk({
  variable: "--font-grotesk",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
});

const fraunces = Fraunces({
  variable: "--font-fraunces",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "900"],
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
  const [nav, settings] = await Promise.all([loadNav(), loadSettings()]);
  return (
    <html lang="es" className={`${grotesk.variable} ${fraunces.variable} h-full`}>
      <body className="min-h-full bg-background text-foreground antialiased">
        <SiteChrome nav={nav} settings={settings}>
          {children}
        </SiteChrome>
      </body>
    </html>
  );
}
