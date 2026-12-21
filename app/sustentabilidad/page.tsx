import type { Metadata } from "next";
import { assets } from "@/lib/catalog";
import { requireSection } from "@/lib/public-content";

export const metadata: Metadata = { title: "Sustentabilidad y Manufactura" };

const steps = [
  {
    step: "01",
    title: "Reciclaje del PET",
    desc: "El PET se obtiene comúnmente de botellas de plástico recicladas.",
  },
  {
    step: "02",
    title: "Triturado",
    desc: "El material se tritura hasta convertirse en gránulos listos para fundirse.",
  },
  {
    step: "03",
    title: "Hilado de fibras",
    desc: "Una vez fundido, pasa por un cabezal de hilado que lo transforma en fibras.",
  },
  {
    step: "04",
    title: "Compactado",
    desc: "Las fibras se compactan junto con fibra de poliéster para crear placas acústicas resistentes y ligeras.",
  },
];

const certifications = [
  "SCS Recycled Content Standard V7-0",
  "Fire Test EN13501-1 — Class B, s1, d0",
  "Surface Burning ASTM E84-16 — Class A",
  "Sound absorption ISO 354:2003 — Class B",
  "OEKO TEX Standard 100 — Class IV",
];

export default async function SustentabilidadPage() {
  await requireSection("sustentabilidad");
  return (
    <main className="min-h-screen pt-16">
      <div className="mx-auto max-w-[1800px] px-10 py-16 lg:px-20">
        <div className="mb-16">
          <p className="mb-3 text-[9px] tracking-[0.3em] text-muted uppercase">Proceso</p>
          <h1 className="font-display mb-7 text-5xl font-light lg:text-7xl">Nuestro material</h1>
          <p className="max-w-2xl text-lg leading-relaxed text-muted">
            Cada placa Luft está conformada por 50% PET reciclado y 50% fibra de poliéster. Por
            cada placa fabricada se reciclan aproximadamente 225 botellas de plástico,
            transformando residuos en soluciones acústicas duraderas, funcionales y estéticamente
            versátiles.
          </p>
        </div>
        <div className="mb-24 grid items-start gap-16 lg:grid-cols-2">
          <div>
            <h2 className="font-display mb-6 text-3xl leading-tight font-light">
              Tecnología CNC de precisión milimétrica
            </h2>
            <p className="mb-10 text-base leading-relaxed text-muted">
              Gracias a la tecnología de corte CNC, podemos lograr acabados de alta precisión y
              mayor flexibilidad en el diseño de los paneles. Este proceso permite crear patrones
              complejos, cortes exactos y soluciones personalizadas de acuerdo con las
              especificaciones de cada proyecto.
            </p>
            <div className="grid grid-cols-2 gap-6">
              {[
                ["12,000", "Placas transformadas"],
                ["±0.1mm", "Tolerancia CNC"],
              ].map(([value, label]) => (
                <div key={label} className="border-l-2 border-foreground pl-4">
                  <p className="font-display text-2xl font-light">{value}</p>
                  <p className="mt-0.5 text-xs text-muted">{label}</p>
                </div>
              ))}
            </div>
          </div>
          <div className="relative max-h-[455px] overflow-hidden bg-black" style={{ aspectRatio: "9/16" }}>
            <video
              src={assets.manufacturaVideo}
              autoPlay
              muted
              loop
              playsInline
              className="absolute inset-0 h-full w-full object-cover"
            />
          </div>
        </div>
        <div className="mb-24 border-t border-border pt-16">
          <h2 className="font-display mb-2 text-3xl font-light">Del PET al panel acústico</h2>
          <p className="mb-12 text-sm font-light text-muted">Pasos para la fabricación de las placas</p>
          <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {steps.map((item) => (
              <div key={item.step} className="border-t-2 border-foreground pt-5">
                <p className="font-display mb-4 text-5xl font-light text-muted/40">{item.step}</p>
                <h3 className="font-display mb-3 text-lg font-light">{item.title}</h3>
                <p className="text-sm leading-relaxed text-muted">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
        <div className="border-t border-border pt-16">
          <p className="mb-5 text-[9px] tracking-[0.35em] text-muted uppercase">
            (Certificaciones del material)
          </p>
          <h2 className="font-display mb-12 text-3xl font-light">Estándares certificados</h2>
          <div className="grid grid-cols-1 gap-[15px] sm:grid-cols-3 lg:grid-cols-5">
            {certifications.map((label) => (
              <div key={label} className="flex flex-col items-center justify-between gap-6 border border-border p-6">
                <div className="flex h-[100px] w-full items-center justify-center bg-secondary/50">
                  <p className="text-[9px] tracking-widest text-muted/40 uppercase">Imagen</p>
                </div>
                <p className="text-center text-xs leading-relaxed text-muted">{label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </main>
  );
}
