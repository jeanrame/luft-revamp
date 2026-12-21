"use client";

import { usePathname } from "next/navigation";
import type { ReactNode } from "react";
import { Footer } from "@/components/footer";
import { Header } from "@/components/header";
import type { Family } from "@/lib/catalog";
import type { SiteSections } from "@/lib/sections";

export type SiteNav = {
  ceiling: Family[];
  wall: Family[];
  ready: { id: string; name: string; desc: string; coverImg: string };
};

export type SiteSettings = {
  siteName: string;
  email: string;
  address: string;
  instagram: string;
  facebook: string;
};

export function SiteChrome({
  nav,
  settings,
  sections,
  children,
}: {
  nav: SiteNav;
  settings: SiteSettings;
  sections: SiteSections;
  children: ReactNode;
}) {
  const pathname = usePathname();
  if (pathname === "/admin" || pathname.startsWith("/admin/") || pathname.startsWith("/ficha/")) return children;
  return (
    <>
      <Header ceiling={nav.ceiling} wall={nav.wall} ready={nav.ready} sections={sections} />
      {children}
      <Footer settings={settings} sections={sections} />
    </>
  );
}
