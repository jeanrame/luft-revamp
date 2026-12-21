import Link from "next/link";
import { notFound } from "next/navigation";
import { FichaDownload } from "@/components/ficha-download";
import { FichaSquareModel } from "@/components/ficha-square-model";
import type { SquareKind, SquareSize } from "@/components/moducloud-square-view";
import { assets, baffleSlimVariants, colorCategories, colorCategoryLabel, paletteFor, type Product, type Swatch } from "@/lib/catalog";
import { FICHA_BENEFITS, FICHA_NRC, fallbackFicha, resolveFicha, thicknessFor, type FichaDoc } from "@/lib/ficha";
import { loadColors, loadProduct } from "@/lib/public-content";

const BOX_SHEET = {
  format: "box",
  family: "baffle.",
  description:
    "Baffle acústico tipo caja, diseñado para instalarse en posición horizontal, paralelo al techo, como parte del tratamiento acústico de espacios interiores.",
  build:
    "Fabricado con panel de fibra de PET de 9 mm de espesor. Su instalación se realiza mediante un sistema de rack o suspensión directa a losa. La separación y disposición de las piezas se definen según los requerimientos del proyecto.",
  benefits: ["no tóxico", "sin olor", "resistente al agua", "fácil de limpiar", "aislante térmico"],
  sizes: ["20 x 120 cm", "30 x 120 cm", "20 x 240 cm", "30 x 240 cm"],
  widths: ["05 cm", "10 cm", "15 cm"],
  thickness: "9 mm",
  specs: [
    `NRC ${FICHA_NRC}`,
    "SCS recycled content standard V7-0",
    "fire test for building materials EN13501-1 class B, s1, d0",
    "surface burning test ASTM E84-16 class A",
    "sounds absorption ISO 354:2003 class B",
    "OEKO TEX standard 100 class IV",
  ],
  note: "* el NRC final dependerá de las dimensiones y cantidad final de baffles instalados.",
  suspension:
    "Cada baffle se suspende directamente de la losa mediante un juego de cables tensores de 1.5 m de longitud.",
  rack: "Los baffles se fijan a una estructura de perfiles tipo T, suspendida de la losa mediante cables tensores de 1.5 m de longitud. Este sistema reduce la cantidad de cables necesarios para el conjunto.",
};

const SIZES = new Set<SquareSize>(["60", "80", "100", "120"]);
const KINDS = new Set<SquareKind>(["SL", "BO"]);

function SheetHeader() {
  return (
    <header className="flex items-start justify-between">
      <img src={assets.logo} alt="Luft" className="h-10 w-auto" />
      <p className="pt-1 text-[11px] leading-tight text-[#6f6a64]">
        harmonizing spaces,
        <br />
        elevating acoustics
      </p>
      <p className="pt-1 text-[11px] text-[#6f6a64]">ficha técnica.</p>
    </header>
  );
}

function ColorSheet({ palette, selected }: { palette: readonly Swatch[]; selected: Swatch }) {
  return (
    <article className="ficha-sheet mx-auto flex min-h-[297mm] w-[210mm] max-w-[calc(100%-2rem)] flex-col bg-[#f7f4ef] px-[16mm] py-[14mm] shadow-sm">
      <SheetHeader />
      <p className="mt-10 text-[#8a847c]">( colores )</p>
      <p className="mt-2 text-[12px]">
        Color de esta ficha: {selected.label} · {colorCategoryLabel(selected.category)}
      </p>
      <div className="mt-5 space-y-5">
        {colorCategories.map((category) => {
          const items = palette.filter((item) => item.category === category.id);
          if (!items.length) return null;
          return (
            <section key={category.id}>
              <p className="mb-2 text-[11px] tracking-[0.16em] text-[#8a847c] uppercase">{category.label}</p>
              <div className="grid grid-cols-5 gap-2">
                {items.map((item) => (
                  <figure key={item.label} className={item.label === selected.label ? "outline outline-1 outline-[#2c2a28]" : ""}>
                    <img src={item.swatch} alt={item.label} className="h-12 w-full object-cover" />
                    <figcaption className="mt-1 text-center text-[9px]">{item.label}</figcaption>
                  </figure>
                ))}
              </div>
            </section>
          );
        })}
      </div>
    </article>
  );
}

function Toolbar({
  href,
  back,
  detail,
  filename,
}: {
  href: string;
  back: string;
  detail: string;
  filename: string;
}) {
  return (
    <div className="ficha-toolbar mx-auto mb-6 flex w-[210mm] max-w-[calc(100%-2rem)] items-center justify-between gap-4">
      <Link href={href} className="text-xs tracking-[0.16em] uppercase">
        ← {back}
      </Link>
      <p className="text-xs text-[#6f6a64]">{detail}</p>
      <FichaDownload filename={filename} />
    </div>
  );
}

function slimImage(cut?: string, suspension?: string) {
  const rack = suspension === "rack";
  if (cut === "wave") return rack ? baffleSlimVariants.rackWave : baffleSlimVariants.wave;
  if (cut === "zigzag") return rack ? baffleSlimVariants.rackZigzag : baffleSlimVariants.zigzag;
  return rack ? baffleSlimVariants.rack : baffleSlimVariants.simple;
}

function DocSheet({
  product,
  selected,
  palette,
  doc,
  imageSrc,
}: {
  product: Product;
  selected: Swatch;
  palette: readonly Swatch[];
  doc: FichaDoc;
  imageSrc: string;
}) {
  const documented = doc.dimensions.length > 0 || doc.specs.length > 0 || doc.install.length > 0;
  return (
    <main className="min-h-screen bg-[#e7e2db] py-8 text-[#2c2a28]">
      <Toolbar
        href={`/producto/${product.id}`}
        back={product.name}
        detail={`${selected.label} · ${colorCategoryLabel(selected.category)}`}
        filename={`Ficha-${product.name.replace(/\s+/g, "-")}-${selected.label}.pdf`}
      />
      <article className="ficha-sheet mx-auto mb-8 flex h-[297mm] w-[210mm] max-w-[calc(100%-2rem)] flex-col overflow-hidden bg-[#f7f4ef] px-[16mm] py-[12mm] shadow-sm">
        <SheetHeader />
        <p className="mt-6 font-display text-[26px] leading-none text-[#8a847c]">({doc.format})</p>
        <h1 className="font-display text-[38px] leading-none">{doc.family}</h1>
        <p className="mt-2 text-[13px]">{product.name}</p>
        <div className="mt-4 grid grid-cols-[0.9fr_1.1fr] gap-4">
          <div className="relative aspect-[4/3] overflow-hidden bg-[#efeae3]">
            <img src={selected.swatch} alt={selected.label} className="absolute inset-0 h-full w-full object-cover" />
          </div>
          <div className="relative min-h-[42mm] overflow-hidden bg-[#efeae3]">
            <img src={imageSrc} alt={product.name} className="absolute inset-0 h-full w-full object-contain p-4" />
          </div>
        </div>
        <div className="mt-5 grid grid-cols-[0.95fr_1.05fr] gap-6 text-[11px] leading-snug">
          <div>
            <p>{doc.description}</p>
            {doc.details ? <p className="mt-2">{doc.details}</p> : null}
            {doc.note ? <p className="mt-2 text-[#6f6a64]">{doc.note}</p> : null}
            <ul className="mt-4 space-y-1">
              {FICHA_BENEFITS.map((item) => (
                <li key={item} className="border-b border-[#ddd6cc] pb-1">
                  • {item}
                </li>
              ))}
            </ul>
          </div>
          <div>
            {documented ? (
              <>
                <p className="text-[#8a847c]">( dimensiones )</p>
                <div className="mt-2 space-y-1">
                  {doc.dimensions.map((item) => (
                    <p key={item}>• {item}</p>
                  ))}
                  <p>• espesor del material: {thicknessFor(selected.label)}</p>
                  <p>• NRC {FICHA_NRC}</p>
                  {doc.specs.map((item) => (
                    <p key={item}>• {item}</p>
                  ))}
                </div>
                {doc.designs?.length ? (
                  <>
                    <p className="mt-3 text-[#8a847c]">( diseños )</p>
                    <div className="mt-2 space-y-1">
                      {doc.designs.map((item) => (
                        <p key={item}>• {item}</p>
                      ))}
                    </div>
                  </>
                ) : null}
                <p className="mt-3 text-[#8a847c]">( instalación )</p>
                <ul className="mt-2 space-y-1">
                  {doc.install.map((item) => (
                    <li key={item}>• {item}</li>
                  ))}
                </ul>
              </>
            ) : (
              <>
                <p>• NRC {FICHA_NRC}</p>
                <p className="mt-2 text-[#6f6a64]">Sin medidas ni espesor en los documentos recibidos.</p>
              </>
            )}
          </div>
        </div>
      </article>
      <ColorSheet palette={palette} selected={selected} />
    </main>
  );
}

function SquareSheet({
  product,
  selected,
  palette,
  size,
  kind,
}: {
  product: Product;
  selected: Swatch;
  palette: readonly Swatch[];
  size: SquareSize;
  kind: SquareKind;
}) {
  const profile =
    kind === "BO"
      ? {
          ficha: `${size} × ${size} × 6 cm · BO`,
          lines: ["• peralte: 6 cm", `• espesor del material: ${thicknessFor(selected.label)}`],
        }
      : {
          ficha: `${size} × ${size} cm · SL · plano`,
          lines: [`• espesor del material: ${thicknessFor(selected.label)}`],
        };
  return (
    <main className="min-h-screen bg-[#e7e2db] py-8 text-[#2c2a28]">
      <Toolbar
        href="/producto/moducloud-square"
        back="Moducloud Square"
        detail={`Prueba · ${selected.label} · ${size} × ${size} cm · ${kind}`}
        filename={`Ficha-Moducloud-Square-${selected.label}-${size}-${kind}.pdf`}
      />
      <article className="ficha-sheet mx-auto mb-8 flex h-[297mm] w-[210mm] max-w-[calc(100%-2rem)] flex-col overflow-hidden bg-[#f7f4ef] px-[16mm] py-[12mm] shadow-sm">
        <SheetHeader />
        <p className="mt-6 font-display text-[26px] leading-none text-[#8a847c]">(square)</p>
        <h1 className="font-display text-[38px] leading-none">moducloud.</h1>
        <div className="mt-4">
          <FichaSquareModel swatch={selected.swatch} label={selected.label} kind={kind} size={size} />
        </div>
        <div className="mt-4 grid grid-cols-[0.95fr_1.05fr] gap-6 text-[11px] leading-snug">
          <div>
            <p>
              {kind === "BO"
                ? `Módulo cuadrado con peralte de ${size} x ${size} x 6 cm, para tratamiento acústico en techo, instalado paralelo a losa con suspensión.`
                : `Módulo cuadrado plano de ${size} x ${size} cm, para tratamiento acústico en techo, instalado paralelo a losa con suspensión.`}
            </p>
            <p className="mt-2">Suministro por unidad. Fabricado con tablero de fibra de PET.</p>
            <ul className="mt-4 space-y-1">
              {FICHA_BENEFITS.map((item) => (
                <li key={item} className="border-b border-[#ddd6cc] pb-1">
                  • {item}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <p className="text-[#8a847c]">( dimensiones )</p>
            <p className="mt-2">• esta ficha: {profile.ficha}</p>
            <p className="mt-2">• medidas:</p>
            {["60 x 60 cm", "80 x 80 cm", "100 x 100 cm", "120 x 120 cm"].map((item) => (
              <p key={item} className="pl-3">
                {item}
              </p>
            ))}
            {profile.lines.map((line) => (
              <p key={line} className="mt-2">
                {line}
              </p>
            ))}
            <p className="mt-2">• NRC {FICHA_NRC}</p>
            <p className="mt-4 text-[#8a847c]">( instalación )</p>
            <ul className="mt-2 space-y-1">
              <li>• Suspensión a losa</li>
            </ul>
          </div>
        </div>
      </article>
      <ColorSheet palette={palette} selected={selected} />
    </main>
  );
}

export default async function FichaPage({
  params,
  searchParams,
}: {
  params: Promise<{ slug: string }>;
  searchParams: Promise<{ color?: string; size?: string; kind?: string; cut?: string; suspension?: string; density?: string }>;
}) {
  const { slug } = await params;
  const [query, product, colors] = await Promise.all([searchParams, loadProduct(slug), loadColors()]);
  if (!product) notFound();
  const palette = paletteFor(colors, product.disabledColors);
  const selected = palette.find((item) => item.label === query.color) ?? palette[0];
  if (!selected) notFound();

  if (slug === "moducloud-square") {
    const size = SIZES.has(query.size as SquareSize) ? (query.size as SquareSize) : "120";
    const kind = KINDS.has(query.kind as SquareKind) ? (query.kind as SquareKind) : "BO";
    return <SquareSheet product={product} selected={selected} palette={palette} size={size} kind={kind} />;
  }

  if (slug !== "baffle-box") {
    const doc = resolveFicha(slug, query) ?? fallbackFicha(product.name);
    const imageSrc = slug === "baffle-slim" ? slimImage(query.cut, query.suspension) : product.imgSrc;
    return <DocSheet product={product} selected={selected} palette={palette} doc={doc} imageSrc={imageSrc} />;
  }

  return (
    <main className="min-h-screen bg-[#e7e2db] py-8 text-[#2c2a28]">
      <Toolbar
        href="/producto/baffle-box"
        back="Baffle Box"
        detail={`Prueba · ${selected.label} · ${colorCategoryLabel(selected.category)}`}
        filename={`Ficha-Baffle-Box-${selected.label}.pdf`}
      />

      <article className="ficha-sheet mx-auto mb-8 flex min-h-[297mm] w-[210mm] max-w-[calc(100%-2rem)] flex-col bg-[#f7f4ef] px-[16mm] py-[14mm] shadow-sm">
        <SheetHeader />
        <p className="mt-10 font-display text-[28px] leading-none text-[#8a847c]">({BOX_SHEET.format})</p>
        <h1 className="font-display text-[42px] leading-none">{BOX_SHEET.family}</h1>
        <div className="mt-8 grid grid-cols-[1fr_1.15fr] gap-4">
          <div className="flex flex-col gap-3">
            <div className="relative aspect-[4/3] overflow-hidden bg-[#efeae3]">
              <img src={selected.swatch} alt={selected.label} className="absolute inset-0 h-full w-full object-cover" />
            </div>
            <div className="relative aspect-[4/3] overflow-hidden bg-[#efeae3]">
              <img src={product.imgSrc} alt={product.name} className="absolute inset-0 h-full w-full object-cover" />
            </div>
          </div>
          <div className="relative min-h-[280px] overflow-hidden bg-[#efeae3]">
            <img src={product.imgSrc} alt="" className="absolute inset-0 h-full w-full object-contain p-6" />
          </div>
        </div>
        <div className="mt-8 grid grid-cols-[0.9fr_1.1fr] gap-8 text-[12px] leading-relaxed">
          <div>
            <p>{BOX_SHEET.description}</p>
            <p className="mt-3">{BOX_SHEET.build}</p>
            <ul className="mt-4 space-y-1">
              {BOX_SHEET.benefits.map((item) => (
                <li key={item} className="border-b border-[#ddd6cc] pb-1">
                  • {item}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <p className="text-[#8a847c]">( dimensiones )</p>
            <div className="mt-2 grid grid-cols-2 gap-4">
              <div>
                <p>• alto x largo:</p>
                {BOX_SHEET.sizes.map((item) => (
                  <p key={item} className="pl-3">
                    {item}
                  </p>
                ))}
              </div>
              <div>
                <p>• ancho:</p>
                {BOX_SHEET.widths.map((item) => (
                  <p key={item} className="pl-3">
                    {item}
                  </p>
                ))}
              </div>
            </div>
            <p className="mt-3">• espesor del material: {BOX_SHEET.thickness}</p>
            <p className="mt-5 text-[#8a847c]">( specs )</p>
            <div className="mt-2 grid grid-cols-2 gap-x-4 gap-y-2">
              {BOX_SHEET.specs.map((item) => (
                <p key={item}>{item}</p>
              ))}
            </div>
            <p className="mt-4 text-[10px] text-[#6f6a64]">{BOX_SHEET.note}</p>
          </div>
        </div>
      </article>

      <article className="ficha-sheet mx-auto mb-8 flex min-h-[297mm] w-[210mm] max-w-[calc(100%-2rem)] flex-col bg-[#f7f4ef] px-[16mm] py-[14mm] shadow-sm">
        <SheetHeader />
        <p className="mt-10 text-[#8a847c]">( instalación )</p>
        <div className="mt-4 grid grid-cols-2 gap-6">
          <div>
            <p className="text-sm">a) suspensión</p>
            <img src="/media/ficha-box-suspension.png" alt="Suspensión directa a losa" className="mt-3 h-[118mm] w-full object-contain" />
            <p className="mt-3 text-[12px] leading-relaxed">{BOX_SHEET.suspension}</p>
          </div>
          <div>
            <p className="text-sm">b) rack</p>
            <img src="/media/ficha-box-rack.png" alt="Suspensión en rack" className="mt-3 h-[118mm] w-full object-contain" />
            <p className="mt-3 text-[12px] leading-relaxed">{BOX_SHEET.rack}</p>
          </div>
        </div>
      </article>

      <ColorSheet palette={palette} selected={selected} />
    </main>
  );
}
