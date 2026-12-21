"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useRef, useState } from "react";
import { ArrowRight, ChevronDown, Menu, X } from "lucide-react";
import { assets, type Family } from "@/lib/catalog";
import { SplitName } from "@/components/split-name";

type ReadyProduct = { id: string; name: string; desc: string; coverImg: string };

const links = [
  { href: "/soluciones", label: "Soluciones Acústicas" },
  { href: "/configurador", label: "Configurador" },
  { href: "/proyectos", label: "Proyectos" },
  { href: "/sustentabilidad", label: "Sustentabilidad y Manufactura" },
  { href: "/nosotros", label: "Nosotros" },
];

function isActive(pathname: string, href: string) {
  if (href === "/productos") {
    return pathname.startsWith("/productos") || pathname.startsWith("/producto");
  }
  return pathname === href || pathname.startsWith(`${href}/`);
}

export function Header({
  ceiling,
  wall,
  ready,
}: {
  ceiling: Family[];
  wall: Family[];
  ready: ReadyProduct;
}) {
  const pathname = usePathname();
  const [megaOpen, setMegaOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [preview, setPreview] = useState<{
    name: string;
    desc: string;
    coverImg: string;
    href: string;
    label: string;
    group: string;
  } | null>(null);
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  function openMega() {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    setMegaOpen(true);
  }

  function scheduleClose() {
    closeTimer.current = setTimeout(() => {
      setMegaOpen(false);
      setPreview(null);
    }, 120);
  }

  function closeAll() {
    setMegaOpen(false);
    setMobileOpen(false);
    setPreview(null);
  }

  return (
    <>
      <header className="fixed top-0 right-0 left-0 z-50 border-b border-border bg-background/95 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-[1800px] items-center justify-between px-8 lg:px-12">
          <Link href="/" onClick={closeAll} className="flex shrink-0 items-center">
            <img
              src={assets.logo}
              alt="LUFT Acoustic Solutions"
              className="h-9 w-auto object-contain"
            />
          </Link>

          <nav className="hidden items-center lg:flex">
            <Link
              href="/soluciones"
              className="border-b-2 px-4 py-5 text-sm whitespace-nowrap transition-all"
              style={{
                borderColor: isActive(pathname, "/soluciones")
                  ? "var(--foreground)"
                  : "transparent",
                color: isActive(pathname, "/soluciones")
                  ? "var(--foreground)"
                  : "var(--muted)",
              }}
            >
              Soluciones Acústicas
            </Link>
            <div onMouseEnter={openMega} onMouseLeave={scheduleClose}>
              <Link
                href="/productos"
                className="flex items-center gap-1.5 border-b-2 px-4 py-5 text-sm transition-all"
                style={{
                  borderColor: isActive(pathname, "/productos")
                    ? "var(--foreground)"
                    : "transparent",
                  color: isActive(pathname, "/productos")
                    ? "var(--foreground)"
                    : "var(--muted)",
                }}
              >
                Productos
                <ChevronDown
                  size={13}
                  className={`transition-transform duration-200 ${megaOpen ? "rotate-180" : ""}`}
                />
              </Link>
            </div>
            {links.slice(1).map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="border-b-2 px-4 py-5 text-sm whitespace-nowrap transition-all"
                style={{
                  borderColor: isActive(pathname, link.href)
                    ? "var(--foreground)"
                    : "transparent",
                  color: isActive(pathname, link.href)
                    ? "var(--foreground)"
                    : "var(--muted)",
                }}
              >
                {link.label}
              </Link>
            ))}
          </nav>

          <button
            type="button"
            className="p-2 text-foreground lg:hidden"
            aria-label={mobileOpen ? "Cerrar menú" : "Abrir menú"}
            onClick={() => setMobileOpen((open) => !open)}
          >
            {mobileOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>

        {mobileOpen && (
          <div className="border-t border-border bg-background lg:hidden">
            <div className="space-y-1 px-8 py-4">
              {[
                { href: "/soluciones", label: "Soluciones Acústicas" },
                { href: "/productos", label: "Productos" },
                ...links.slice(1),
              ].map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={closeAll}
                  className="block w-full border-b border-border py-3 text-left text-sm"
                  style={{
                    color: isActive(pathname, link.href)
                      ? "var(--foreground)"
                      : "var(--muted)",
                  }}
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </div>
        )}
      </header>

      {megaOpen && (
        <>
          <div
            className="fixed top-16 right-0 left-0 z-40 border-b border-border bg-background shadow-2xl"
            onMouseEnter={openMega}
            onMouseLeave={scheduleClose}
          >
            <div className="grid min-h-[420px] grid-cols-2">
              <MegaColumn
                label="Ceilings"
                items={ceiling.map((family) => ({
                  name: family.name,
                  desc: family.desc,
                  coverImg: family.coverImg,
                  href: `/productos/${family.id}`,
                  group: "Ceilings",
                }))}
                preview={preview}
                onPreview={setPreview}
                onNavigate={closeAll}
              />
              <div className="relative overflow-hidden">
                <PreviewPane preview={preview?.group === "Walls" || preview?.group === "Ready To Use" ? preview : null} />
                <div className="relative z-0 flex flex-col gap-8 px-12 py-10">
                  <div>
                    <p className="mb-8 text-[9px] tracking-[0.3em] text-muted uppercase">
                      Walls
                    </p>
                    <div className="space-y-5">
                      {wall.map((family) => (
                        <Link
                          key={family.id}
                          href={`/producto/${family.productIds[0]}`}
                          className="group block w-full text-left"
                          onMouseEnter={() =>
                            setPreview({
                              name: family.name,
                              desc: family.desc,
                              coverImg: family.coverImg,
                              href: `/producto/${family.productIds[0]}`,
                              label: "Colección — Walls",
                              group: "Walls",
                            })
                          }
                          onClick={closeAll}
                        >
                          <span className="flex items-baseline justify-between pr-4">
                            <SplitName
                              name={family.name}
                              className="text-3xl transition-opacity duration-200 group-hover:opacity-30"
                            />
                            <ArrowRight
                              size={14}
                              className="-translate-x-2 opacity-0 transition-all duration-200 group-hover:translate-x-0 group-hover:opacity-100"
                            />
                          </span>
                        </Link>
                      ))}
                    </div>
                  </div>
                  <div className="border-t border-border pt-7">
                    <p className="mb-6 text-[9px] tracking-[0.3em] text-muted uppercase">
                      Ready To Use
                    </p>
                    <Link
                      href={`/producto/${ready.id}`}
                      className="group block w-full text-left"
                      onMouseEnter={() =>
                        setPreview({
                          name: ready.name,
                          desc: ready.desc,
                          coverImg: ready.coverImg,
                          href: `/producto/${ready.id}`,
                          label: "Ready To Use",
                          group: "Ready To Use",
                        })
                      }
                      onClick={closeAll}
                    >
                      <span className="flex items-baseline justify-between pr-4">
                        <SplitName
                          name={ready.name}
                          className="text-3xl transition-opacity duration-200 group-hover:opacity-30"
                        />
                        <ArrowRight
                          size={14}
                          className="-translate-x-2 opacity-0 transition-all duration-200 group-hover:translate-x-0 group-hover:opacity-100"
                        />
                      </span>
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <button
            type="button"
            aria-label="Cerrar menú de productos"
            className="fixed inset-0 top-16 z-30 bg-black/10"
            onClick={() => setMegaOpen(false)}
          />
        </>
      )}
    </>
  );
}

function MegaColumn({
  label,
  items,
  preview,
  onPreview,
  onNavigate,
}: {
  label: string;
  items: {
    name: string;
    desc: string;
    coverImg: string;
    href: string;
  }[];
  preview: { group?: string; coverImg: string; name: string; desc: string; href: string; label: string } | null;
  onPreview: (item: {
    name: string;
    desc: string;
    coverImg: string;
    href: string;
    label: string;
    group: string;
  }) => void;
  onNavigate: () => void;
}) {
  const active = preview?.group === label ? preview : null;
  return (
    <div className="relative overflow-hidden border-r border-border">
      <PreviewPane preview={active} />
      <div className="relative z-0 px-12 py-10">
        <p className="mb-8 text-[9px] tracking-[0.3em] text-muted uppercase">{label}</p>
        <div className="space-y-5">
          {items.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="group block w-full text-left"
              onMouseEnter={() =>
                onPreview({ ...item, label: `Colección — ${label}`, group: label })
              }
              onClick={onNavigate}
            >
              <span className="flex items-baseline justify-between pr-4">
                <SplitName
                  name={item.name}
                  className="text-3xl transition-opacity duration-200 group-hover:opacity-30"
                />
                <ArrowRight
                  size={14}
                  className="-translate-x-2 opacity-0 transition-all duration-200 group-hover:translate-x-0 group-hover:opacity-100"
                />
              </span>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}

function PreviewPane({
  preview,
}: {
  preview: { coverImg: string; name: string; desc: string; href: string; label: string } | null;
}) {
  return (
    <div
      className="absolute inset-0 z-10 transition-opacity duration-400"
      style={{ opacity: preview ? 1 : 0, pointerEvents: preview ? "auto" : "none" }}
    >
      {preview && (
        <>
          <img src={preview.coverImg} alt={preview.name} className="h-full w-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-transparent" />
          <div className="absolute right-12 bottom-10 left-12 text-white">
            <p className="mb-2 text-[9px] tracking-[0.25em] uppercase opacity-60">
              {preview.label}
            </p>
            <h3 className="font-display mb-3 text-4xl leading-none font-light">
              <SplitName name={preview.name} />
            </h3>
            <p className="line-clamp-2 max-w-sm text-sm leading-relaxed opacity-90">
              {preview.desc}
            </p>
            <Link
              href={preview.href}
              className="mt-5 inline-flex items-center gap-2 border border-white/40 px-5 py-2.5 text-sm transition-colors hover:bg-white hover:text-black"
            >
              Ver colección <ArrowRight size={13} />
            </Link>
          </div>
        </>
      )}
    </div>
  );
}
