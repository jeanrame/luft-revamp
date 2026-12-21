import Link from "next/link";
import { assets } from "@/lib/catalog";
import type { SiteSettings } from "@/components/site-chrome";
import { SITE_SECTIONS, type SiteSections } from "@/lib/sections";

const footerKeys = new Set(["productos", "proyectos", "nosotros"]);

const legal = [
  { href: "/privacidad", label: "Privacidad" },
  { href: "/terminos", label: "Términos" },
  { href: "/cookies", label: "Cookies" },
];

export function Footer({ settings, sections }: { settings: SiteSettings; sections: SiteSections }) {
  const links = SITE_SECTIONS.filter((section) => footerKeys.has(section.key) && sections[section.key]);
  return (
    <footer className="bg-foreground text-white">
      <div className="mx-auto max-w-[1800px] px-10 py-16 lg:px-20">
        <div className="mb-14 grid items-start gap-12 lg:grid-cols-[1fr_auto]">
          <div>
            <img
              src={assets.logo}
              alt="LUFT Acoustic Solutions"
              className="mb-8 h-9 w-auto object-contain brightness-0 invert"
            />
            <div className="mb-8 flex items-center gap-8">
              {links.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="font-body text-sm text-white/50 transition-colors hover:text-white"
                >
                  {link.label}
                </Link>
              ))}
            </div>
            <div className="flex items-center gap-6">
              {settings.instagram ? (
              <a
                href={settings.instagram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="text-white/40 transition-colors hover:text-white"
              >
                <svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                  <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
                </svg>
              </a>
              ) : null}
              {settings.facebook ? (
              <a
                href={settings.facebook}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
                className="text-white/40 transition-colors hover:text-white"
              >
                <svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
                </svg>
              </a>
              ) : null}
            </div>
          </div>
          <div className="text-left lg:text-right">
            <p className="mb-5 text-[9px] uppercase tracking-[0.25em] text-white/30">
              Contacto
            </p>
            <div className="space-y-2.5 text-sm text-white/50">
              {settings.email ? (
                <p>
                  <a href={`mailto:${settings.email}`} className="hover:text-white">
                    {settings.email}
                  </a>
                </p>
              ) : null}
              {settings.address ? <p>{settings.address}</p> : null}
            </div>
          </div>
        </div>
        <div className="flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-8 sm:flex-row">
          <p className="text-xs text-white/30">
            © 2025 {settings.siteName}. Todos los derechos reservados.
          </p>
          <div className="flex gap-6">
            {legal.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-xs text-white/30 transition-colors hover:text-white/60"
              >
                {link.label}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
