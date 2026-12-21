import type { Metadata } from "next";
import { ContactForm } from "@/components/contact-form";
import { assets } from "@/lib/catalog";
import { loadProducts, requireSection } from "@/lib/public-content";

export const metadata: Metadata = { title: "Nosotros" };

export default async function NosotrosPage({
  searchParams,
}: {
  searchParams: Promise<{ interes?: string; color?: string }>;
}) {
  await requireSection("nosotros");
  const [{ interes, color }, products] = await Promise.all([searchParams, loadProducts()]);

  return (
    <main className="min-h-screen pt-16">
      <div className="mx-auto max-w-[1800px] px-10 py-16 lg:px-20">
        <div className="mb-20">
          <p className="mb-3 text-[9px] tracking-[0.3em] text-muted uppercase">La empresa</p>
          <h1 className="font-display text-5xl font-light lg:text-7xl">Nosotros</h1>
        </div>
        <div className="mb-24 grid items-start gap-16 lg:grid-cols-2">
          <div>
            <h2 className="font-display mb-9 text-4xl leading-[1.15] font-light lg:text-5xl">
              En Luft, el sonido toma forma.
            </h2>
            <p className="mb-8 text-base leading-relaxed text-muted">
              Somos una marca de soluciones acústicas que transforma materiales reciclados en
              superficies de alto desempeño, diseñadas para mejorar el confort sonoro y elevar la
              experiencia espacial.
            </p>
            <div className="border-l-2 border-foreground pl-6">
              <p className="mb-3 text-[9px] tracking-[0.3em] text-muted uppercase">
                Confort invisible
              </p>
              <p className="text-base leading-relaxed text-muted">
                El sonido, aunque no se ve, define cómo percibimos un lugar: puede hacerlo más
                cómodo, más claro, más íntimo o más funcional. En Luft trabajamos con esa
                dimensión intangible del espacio, transformando el ruido y la reverberación en
                equilibrio acústico.
              </p>
            </div>
          </div>
          <div className="relative h-[500px] overflow-hidden bg-black">
            <video
              src={assets.nosotrosVideo}
              autoPlay
              muted
              loop
              playsInline
              className="absolute inset-0 h-full w-full object-cover"
            />
          </div>
        </div>
      </div>
      <section id="contacto" className="border-t border-border">
        <div className="mx-auto grid max-w-[1800px] items-start gap-20 px-10 py-20 lg:grid-cols-[1fr_520px] lg:px-20">
          <div>
            <p className="mb-5 text-[9px] tracking-[0.35em] text-muted uppercase">(Contacto)</p>
            <h2 className="font-display mb-6 text-4xl leading-[1.15] font-light lg:text-5xl">
              Hablemos de tu proyecto.
            </h2>
            <p className="text-base leading-relaxed text-muted">
              Cuéntanos en qué estás trabajando y un especialista Luft se pondrá en contacto
              contigo.
            </p>
          </div>
          <ContactForm
            initialInterest={interes ?? ""}
            initialColor={color ?? ""}
            productNames={products.map((product) => product.name)}
          />
        </div>
      </section>
    </main>
  );
}
