"use client";

import Link from "next/link";
import dynamic from "next/dynamic";
import { useMemo, useState } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { SplitName } from "@/components/split-name";
import { baffleSlimVariants, colorCategories, colorCategoryLabel, paletteFor, type Product, type Swatch } from "@/lib/catalog";
import { resolveFicha, thicknessFor } from "@/lib/ficha";

const BaffleSlimView = dynamic(
  () => import("@/components/baffle-slim-view").then((mod) => mod.BaffleSlimView),
  { ssr: false },
);

const ModucloudSquareView = dynamic(
  () => import("@/components/moducloud-square-view").then((mod) => mod.ModucloudSquareView),
  { ssr: false },
);

const fallbackShow = {
  highlights: true,
  colors: true,
  description: true,
  benefits: true,
  specs: true,
  designs: true,
  certifications: true,
  downloads: true,
  downloadSheet: true,
  downloadCad: true,
  downloadGuide: true,
  related: true,
};

export function ProductDetail({
  product,
  related,
  colors,
  showConfigurator = true,
}: {
  product: Product;
  related: Product[];
  colors: Swatch[];
  showConfigurator?: boolean;
}) {
  const palette = useMemo(() => paletteFor(colors, product.disabledColors), [colors, product]);
  const [colorIndex, setColorIndex] = useState(0);
  const [cut, setCut] = useState<"simple" | "wave" | "zigzag">("simple");
  const [suspension, setSuspension] = useState<"simple" | "rack">("simple");
  const [density, setDensity] = useState<"soft" | "medium" | "high" | null>(null);
  const [squareSize, setSquareSize] = useState<"60" | "80" | "100" | "120">("120");
  const [squareKind, setSquareKind] = useState<"SL" | "BO">("BO");
  const [circleKind, setCircleKind] = useState<"SL" | "BO">("SL");
  const color = palette[colorIndex];

  const displayName = useMemo(() => {
    if (product.id !== "baffle-slim") return product.name;
    if (suspension === "rack") {
      if (cut === "wave") return "Baffle Rack Wave";
      if (cut === "zigzag") return "Baffle Rack ZigZag";
      return "Baffle Rack Slim";
    }
    if (cut === "wave") return "Baffle Slim Wave";
    if (cut === "zigzag") return "Baffle Slim ZigZag";
    return "Baffle Slim";
  }, [product, cut, suspension]);

  const details =
    product.id === "baffle-slim" && suspension === "rack"
      ? `${product.details} Sistema de suspensión tipo T que permite instalar varios baffles por módulo en parrilla.`
      : product.details;

  const densityNote =
    product.id !== "wall-panel" || density === null
      ? ""
      : density === "soft"
        ? "Panel con diseño ranurado que abarca del 1 al 15% de la placa."
        : density === "medium"
          ? "Panel con diseño ranurado que abarca del 15 al 40% de la placa."
          : "Panel con diseño ranurado que abarca del 40 al 60% de la placa.";

  const show = product.show ?? fallbackShow;
  const image = resolveImage(product, show.colors && color ? color.label : "", cut, suspension);
  const showBaffleModel = product.id === "baffle-slim" && suspension === "simple" && Boolean(color);
  const showSquareModel = product.id === "moducloud-square" && Boolean(color);
  const highlights = product.highlights ?? [
    { label: "NRC", value: "0.55–0.60" },
    { label: "SCS", value: "V7-0" },
    { label: "Fuego", value: "B-s1,d0" },
  ];
  const downloads = (product.downloads ?? [
    { id: "sheet" as const, label: "Ficha Técnica", sub: "PDF — 2.4 MB" },
    { id: "cad" as const, label: "Plano CAD (DWG)", sub: "DWG — 890 KB" },
    { id: "guide" as const, label: "Guía de Instalación", sub: "PDF — 1.8 MB" },
  ]).filter((item) => {
    if (item.id === "sheet") return show.downloadSheet;
    if (item.id === "cad") return show.downloadCad;
    return show.downloadGuide;
  });
  const quoteParams = new URLSearchParams({ interes: displayName });
  if (show.colors && color) quoteParams.set("color", `${color.label} · ${colorCategoryLabel(color.category)}`);
  const quote = `/nosotros?${quoteParams.toString()}#contacto`;
  const showDescription = show.description && Boolean(details);
  const showBenefits = show.benefits && Boolean(product.benefits?.length);
  const showDesigns = show.designs && Boolean(product.designs?.length);
  const showCertifications = show.certifications && Boolean(product.certifications?.length);
  const cloudKind = product.id === "moducloud-square" ? squareKind : product.id === "moducloud-circle" ? circleKind : null;
  const formatLabel =
    cloudKind === "SL"
      ? "Slim"
      : cloudKind === "BO"
        ? "Box"
        : product.id === "baffle-slim" || product.id === "baffle-wave"
          ? "Slim"
          : product.id === "baffle-box"
            ? "Box"
            : null;
  const doc = resolveFicha(product.id, {
    cut,
    suspension,
    density: density ?? undefined,
    kind: cloudKind ?? undefined,
  });
  const dimensions =
    product.id === "moducloud-square"
      ? squareKind === "BO"
        ? ["60 x 60 x 6 cm", "80 x 80 x 6 cm", "100 x 100 x 6 cm", "120 x 120 x 6 cm"]
        : ["60 x 60 cm", "80 x 80 cm", "100 x 100 cm", "120 x 120 cm"]
      : doc?.dimensions?.length
        ? doc.dimensions
        : (product.dimensions ?? []);
  const thickness = color ? thicknessFor(color.label) : null;
  const specifications = highlights.filter((item) => ["nrc", "scs", "fuego"].includes(item.label.trim().toLowerCase()));

  return (
    <main className="min-h-screen bg-background pt-16">
      <div className="mx-auto max-w-[1800px] border-b border-border px-10 py-5 lg:px-20">
        <Link
          href="/productos"
          className="inline-flex items-center gap-2 text-sm text-muted transition-colors hover:text-foreground"
        >
          <ArrowLeft size={14} />
          Productos
        </Link>
      </div>

      <section className="mx-auto max-w-[1800px] px-10 py-14 lg:px-20">
        <div className="grid items-start gap-16 lg:grid-cols-[420px_1fr]">
          <div className="space-y-8 lg:sticky lg:top-24">
            <div>
              <span className="mb-1 block text-[9px] tracking-[0.3em] text-muted uppercase">
                {product.categoryLabel}
              </span>
              {product.productType && (
                <span className="mb-4 block text-[9px] tracking-[0.2em] text-muted/60 uppercase">
                  {product.productType}
                </span>
              )}
              <h1 className="font-display text-5xl leading-none font-light">
                <SplitName name={displayName} />
              </h1>
            </div>

            {showDescription && (
              <div>
                <p className="mb-3 text-[9px] tracking-[0.25em] text-muted uppercase">Descripción</p>
                <p className="text-sm leading-relaxed text-muted">{details}</p>
                {densityNote && <p className="mt-3 text-sm leading-relaxed text-muted">{densityNote}</p>}
              </div>
            )}

            {cloudKind && (
              <OptionGroup
                label="Slim o Box"
                options={[
                  ["SL", "Slim"],
                  ["BO", "Box"],
                ]}
                value={cloudKind}
                onChange={(value) => {
                  if (product.id === "moducloud-square") setSquareKind(value as typeof squareKind);
                  else setCircleKind(value as typeof circleKind);
                }}
              />
            )}
            {!cloudKind && formatLabel && (
              <div>
                <p className="mb-3 text-[9px] tracking-[0.25em] text-muted uppercase">Slim o Box</p>
                <p className="text-sm text-muted">{formatLabel}</p>
              </div>
            )}

            {product.id === "baffle-slim" && (
              <OptionGroup
                label="Tipo de corte"
                options={[
                  ["simple", "Simple"],
                  ["wave", "Wave"],
                  ["zigzag", "Zigzag"],
                ]}
                value={cut}
                onChange={(value) => setCut(value as typeof cut)}
              />
            )}
            {(product.id === "baffle-slim" || product.id === "baffle-box") && (
              <OptionGroup
                label="Suspensión"
                options={[
                  ["simple", "Simple"],
                  ["rack", "Rack"],
                ]}
                value={suspension}
                onChange={(value) => setSuspension(value as typeof suspension)}
              />
            )}
            {product.id === "wall-panel" && (
              <div>
                <p className="mb-3 text-[9px] tracking-[0.25em] text-muted uppercase">
                  Densidad
                  {density
                    ? ` — ${density === "soft" ? "Soft" : density === "medium" ? "Medium" : "High"} Density`
                    : ""}
                </p>
                <OptionGroup
                  options={[
                    ["soft", "Soft Density"],
                    ["medium", "Medium Density"],
                    ["high", "High Density"],
                  ]}
                  value={density ?? ""}
                  onChange={(value) => setDensity(value as typeof density)}
                />
              </div>
            )}

            {dimensions.length > 0 && (
              <div>
                <p className="mb-3 text-[9px] tracking-[0.25em] text-muted uppercase">Dimensiones</p>
                {product.id === "moducloud-square" && (
                  <div className="mb-3">
                    <OptionGroup
                      options={[
                        ["60", "60 × 60"],
                        ["80", "80 × 80"],
                        ["100", "100 × 100"],
                        ["120", "120 × 120"],
                      ]}
                      value={squareSize}
                      onChange={(value) => setSquareSize(value as typeof squareSize)}
                    />
                  </div>
                )}
                <ul className="space-y-1.5">
                  {dimensions.map((item) => (
                    <li key={item} className="flex items-center gap-2 text-sm text-muted">
                      <span className="inline-block h-1.5 w-1.5 shrink-0 rounded-full bg-foreground" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {thickness && (
              <div>
                <p className="mb-3 text-[9px] tracking-[0.25em] text-muted uppercase">Espesor</p>
                <p className="text-sm text-muted">{thickness}</p>
              </div>
            )}

            {show.colors && color && (
            <div>
              <p className="mb-3 text-[9px] tracking-[0.25em] text-muted uppercase">
                Color seleccionado — <span className="text-foreground">{color.label}</span>
                <span> · {colorCategoryLabel(color.category)}</span>
              </p>
              <div className="space-y-4">
                {colorCategories.map((category) => {
                  const items = palette.flatMap((item, index) =>
                    item.category === category.id ? [{ item, index }] : [],
                  );
                  if (!items.length) return null;
                  return (
                    <div key={category.id}>
                      <p className="mb-2 text-[9px] tracking-[0.22em] text-muted uppercase">{category.label}</p>
                      <div className="flex flex-wrap gap-2">
                        {items.map(({ item, index }) => (
                          <button
                            key={item.label}
                            type="button"
                            title={`${item.label} · ${category.label}`}
                            onClick={() => setColorIndex(index)}
                            className="relative h-9 w-9 shrink-0 overflow-hidden transition-all hover:scale-110"
                            style={{
                              border:
                                colorIndex === index
                                  ? "2px solid var(--foreground)"
                                  : "1px solid var(--border)",
                              outline: colorIndex === index ? "2px solid var(--background)" : "none",
                              outlineOffset: colorIndex === index ? "-4px" : "0",
                            }}
                          >
                            <img src={item.swatch} alt={item.label} className="absolute inset-0 h-full w-full object-cover" />
                          </button>
                        ))}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
            )}

            <div className="space-y-3 pt-2">
              <Link
                href={quote}
                className="group flex w-full items-center justify-center gap-2 bg-foreground py-4 text-sm font-medium text-white transition-opacity hover:opacity-80"
              >
                Solicitar cotización
                <ArrowRight size={14} className="transition-transform group-hover:translate-x-0.5" />
              </Link>
              {showConfigurator ? (
              <Link
                href="/configurador"
                className="block w-full border border-border py-3.5 text-center text-sm transition-colors hover:border-foreground"
              >
                Configura el producto
              </Link>
              ) : null}
            </div>
          </div>

          <div className="mx-auto w-4/5">
            <div className="relative aspect-square overflow-hidden bg-secondary">
              {showBaffleModel && color ? (
                <BaffleSlimView swatch={color.swatch} label={color.label} cut={cut} />
              ) : showSquareModel && color ? (
                <ModucloudSquareView swatch={color.swatch} label={color.label} kind={squareKind} size={squareSize} />
              ) : (
                <img
                  src={image}
                  alt={show.colors && color ? `${displayName} — ${color.label}` : displayName}
                  className="absolute inset-0 h-full w-full object-cover transition-opacity duration-300"
                />
              )}
            </div>
          </div>
        </div>
      </section>

      {show.highlights && specifications.length > 0 && (
      <section className="border-t border-border">
        <div className="mx-auto max-w-[1800px] px-10 py-20 lg:px-20">
          <p className="mb-5 text-[9px] tracking-[0.3em] text-muted uppercase">Especificaciones</p>
          <h2 className="font-display mb-10 text-3xl font-light">NRC, SCS, Fuego</h2>
          <div
            className="grid border border-border"
            style={{ gridTemplateColumns: `repeat(${Math.min(specifications.length, 3)}, minmax(0, 1fr))` }}
          >
            {specifications.map((item) => (
              <div key={item.label} className="border-r border-border px-4 py-6 text-center last:border-r-0">
                <p className="font-display text-2xl font-light">{item.value}</p>
                <p className="mt-1 text-[9px] tracking-widest text-muted uppercase">{item.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      )}

      {showBenefits && (
      <section className="border-t border-border">
        <div className="mx-auto max-w-[1800px] px-10 py-20 lg:px-20">
          <p className="mb-5 text-[9px] tracking-[0.3em] text-muted uppercase">Beneficios</p>
          <div className="space-y-4">
            {product.benefits?.map((benefit) => (
              <div key={benefit} className="flex items-center gap-3">
                <div className="h-1.5 w-1.5 shrink-0 rounded-full bg-foreground" />
                <p className="text-sm text-muted">{benefit}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      )}

      {(showDesigns || showCertifications) && (
      <section className="border-t border-border bg-secondary/40">
        <div className="mx-auto max-w-[1800px] px-10 py-20 lg:px-20">
          {showDesigns && (
            <div>
              <p className="mb-6 text-[9px] tracking-[0.3em] text-muted uppercase">
                Diseños disponibles
              </p>
              <div className="flex flex-wrap gap-3">
                {product.designs?.map((design) => (
                  <span key={design} className="border border-border px-4 py-2 text-sm">
                    {design}
                  </span>
                ))}
              </div>
            </div>
          )}
          {showCertifications && (
            <div className={showDesigns ? "mt-12" : ""}>
              <p className="mb-6 text-[9px] tracking-[0.3em] text-muted uppercase">Certificaciones</p>
              <div className="flex flex-wrap gap-3">
                {product.certifications?.map((item) => (
                  <span key={item} className="bg-black px-5 py-3 text-sm font-medium text-white">
                    {item}
                  </span>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>
      )}

      {show.downloads && downloads.length > 0 && (
      <section className="mx-auto max-w-[1800px] border-t border-border px-10 py-20 lg:px-20">
        <p className="mb-5 text-[9px] tracking-[0.3em] text-muted uppercase">Recursos</p>
        <h2 className="font-display mb-10 text-3xl font-light">Descargas</h2>
        <div className="grid grid-cols-1 gap-[15px] sm:grid-cols-2 lg:grid-cols-3">
          {downloads.map((item) => {
            const sheetHref =
              item.id === "sheet" && color
                ? product.id === "moducloud-square"
                  ? `/ficha/moducloud-square?color=${encodeURIComponent(color.label)}&size=${squareSize}&kind=${squareKind}`
                  : product.id === "baffle-slim"
                    ? `/ficha/baffle-slim?color=${encodeURIComponent(color.label)}&cut=${cut}&suspension=${suspension}`
                    : product.id === "moducloud-circle"
                      ? `/ficha/moducloud-circle?color=${encodeURIComponent(color.label)}&kind=${circleKind}`
                      : product.id === "wall-panel" && density
                      ? `/ficha/wall-panel?color=${encodeURIComponent(color.label)}&density=${density}`
                      : `/ficha/${product.id}?color=${encodeURIComponent(color.label)}`
                : null;
            const body = (
              <div>
                <p className="text-sm font-medium">{item.label}</p>
                {sheetHref ? (
                  <p className="mt-0.5 text-xs text-muted">Prueba generada con el color elegido</p>
                ) : item.sub ? (
                  <p className="mt-0.5 text-xs text-muted">{item.sub}</p>
                ) : null}
              </div>
            );
            if (sheetHref) {
              return (
                <Link
                  key={item.id}
                  href={sheetHref}
                  className="flex items-center gap-4 border border-border bg-background p-5 text-left transition-colors hover:border-foreground"
                >
                  {body}
                </Link>
              );
            }
            return (
              <div
                key={item.id}
                className="flex items-center gap-4 border border-border bg-background p-5 text-left"
              >
                {body}
              </div>
            );
          })}
        </div>
      </section>
      )}

      {show.related && related.length > 0 && (
      <section className="mx-auto max-w-[1800px] border-t border-border px-10 py-20 lg:px-20">
        <p className="mb-5 text-[9px] tracking-[0.3em] text-muted uppercase">
          También te puede interesar
        </p>
        <h2 className="font-display mb-10 text-3xl font-light">Productos relacionados</h2>
        <div className="grid grid-cols-1 gap-[15px] sm:grid-cols-3">
          {related.map((item) => (
            <Link key={item.id} href={`/producto/${item.id}`} className="group">
              <div className="relative aspect-[4/3] overflow-hidden bg-secondary p-[14%]">
                <img
                  src={item.coverImg}
                  alt={item.name}
                  className="h-full w-full object-contain transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <div className="pt-4">
                <h3 className="font-display mb-1 text-lg font-light">
                  <SplitName name={item.name} />
                </h3>
                <p className="line-clamp-2 text-sm text-muted">{item.desc}</p>
              </div>
            </Link>
          ))}
        </div>
      </section>
      )}
    </main>
  );
}

function OptionGroup({
  label,
  options,
  value,
  onChange,
}: {
  label?: string;
  options: string[][];
  value: string;
  onChange: (value: string) => void;
}) {
  return (
    <div>
      {label && (
        <p className="mb-3 text-[9px] tracking-[0.25em] text-muted uppercase">{label}</p>
      )}
      <div className="flex flex-wrap gap-2">
        {options.map(([id, text]) => {
          const active = value === id;
          return (
            <button
              key={id}
              type="button"
              onClick={() => onChange(id)}
              className={`border px-4 py-2 text-xs transition-colors ${
                active
                  ? "border-foreground bg-foreground text-background"
                  : "border-border text-muted hover:border-foreground hover:text-foreground"
              }`}
            >
              {text}
            </button>
          );
        })}
      </div>
    </div>
  );
}

function resolveImage(
  product: Product,
  color: string,
  cut: "simple" | "wave" | "zigzag",
  suspension: "simple" | "rack",
) {
  if (product.id === "baffle-slim") {
    if (suspension === "rack" && cut === "wave") return baffleSlimVariants.rackWave;
    if (suspension === "rack" && cut === "zigzag") return baffleSlimVariants.rackZigzag;
    if (suspension === "rack") return baffleSlimVariants.rack;
    if (cut === "wave") return baffleSlimVariants.wave;
    if (cut === "zigzag") return baffleSlimVariants.zigzag;
    return baffleSlimVariants.simple;
  }
  if (product.id === "baffle-box" && suspension === "rack") return baffleSlimVariants.rackBox;
  return product.colorRenders?.[color] ?? product.coverImg ?? product.imgSrc;
}
