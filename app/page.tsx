import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { SplitName } from "@/components/split-name";
import { assets, getProduct, homeSolutions } from "@/lib/catalog";
import { loadHome, loadProducts, loadSections } from "@/lib/public-content";

export default async function HomePage() {
  const [home, products, sections] = await Promise.all([loadHome(), loadProducts(), loadSections()]);
  const cards = homeSolutions.map((item) => ({
    ...item,
    product: products.find((product) => product.id === item.productId) ?? getProduct(item.productId)!,
  }));
  const featured = cards[4];

  return (
    <main className="pt-16">
      <section className="relative w-full bg-neutral-900" style={{ height: "calc(100vh - 64px)" }}>
        <video
          src={home.video}
          autoPlay
          muted
          loop
          playsInline
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/5 via-transparent to-black/55" />
        <div className="absolute right-10 bottom-10 left-10 flex items-end justify-between gap-6">
          <h1 className="leading-[1.1] text-white">
            <span className="block">
              <span className="font-body text-2xl font-light opacity-60 lg:text-[43px]">
                (harmonizing)
              </span>
              <span className="font-display ml-2 text-3xl font-light lg:text-[43px]">spaces</span>
            </span>
            <span className="mt-1 block">
              <span className="font-body text-2xl font-light opacity-60 lg:text-[43px]">
                (elevating)
              </span>
              <span className="font-display ml-2 text-3xl font-light lg:text-[43px]">
                acoustics
              </span>
            </span>
          </h1>
          <div className="flex items-center gap-3">
            {sections.soluciones ? (
            <Link
              href="/soluciones"
              className="group flex items-center gap-2 rounded-full border border-white/35 px-5 py-3 text-sm text-white transition-colors hover:bg-white hover:text-black"
            >
              Nuestros servicios
              <ArrowRight size={14} className="transition-transform group-hover:translate-x-0.5" />
            </Link>
            ) : null}
            {sections.productos ? (
            <Link
              href="/productos"
              className="group flex items-center gap-2 rounded-full border border-white/35 px-5 py-3 text-sm text-white transition-colors hover:bg-white hover:text-black"
            >
              Ver productos
              <ArrowRight size={14} className="transition-transform group-hover:translate-x-0.5" />
            </Link>
            ) : null}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-[1800px] px-10 py-20 lg:px-20 lg:py-28">
        <div className="grid items-stretch gap-16 lg:grid-cols-2">
          <div className="flex flex-col justify-center">
            <p className="mb-7 text-[9px] tracking-[0.35em] text-muted uppercase">{home.eyebrow}</p>
            <h2 className="font-display mb-8 text-3xl leading-[1.15] font-light lg:text-5xl xl:text-[3.5rem]">
              {home.title}
            </h2>
            <p className="text-base leading-relaxed text-muted">{home.body}</p>
          </div>
          <div className="relative min-h-[480px] overflow-hidden bg-secondary">
            <img
              src={home.image}
              alt={home.imageAlt}
              className="absolute inset-0 h-full w-full object-cover"
            />
          </div>
        </div>
      </section>

      {sections.productos ? (
      <section className="mx-auto max-w-[1800px] px-10 pb-28 lg:px-20">
        <div className="mb-9 flex items-baseline justify-between">
          <h2 className="font-display text-3xl font-light lg:text-4xl">Nuestras Soluciones</h2>
          {sections.productos ? (
          <Link
            href="/productos"
            className="group flex items-center gap-2 text-sm text-muted transition-colors hover:text-foreground"
          >
            Ver todos
            <ArrowRight size={13} className="transition-transform group-hover:translate-x-0.5" />
          </Link>
          ) : null}
        </div>
        <div
          className="solutions-grid grid gap-[15px]"
          style={{ gridTemplateColumns: "1fr 1fr 1.45fr" }}
        >
          {cards.slice(0, 4).map((card, index) => (
            <Link
              key={`${card.product.id}-${index}`}
              href={`/producto/${card.product.id}`}
              className="group relative aspect-square cursor-pointer overflow-hidden bg-secondary"
              style={{ gridColumn: (index % 2) + 1, gridRow: Math.floor(index / 2) + 1 }}
            >
              <img
                src={card.image}
                alt={card.product.name}
                className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-black/8 transition-colors duration-300 group-hover:bg-black/20" />
              <div className="absolute right-0 bottom-0 left-0 h-24 bg-gradient-to-t from-black/25 to-transparent" />
              <div className="absolute bottom-5 left-5 text-white">
                <p className="mb-1 text-[8px] tracking-[0.2em] uppercase opacity-55">
                  {card.product.category === "ceiling" ? "Ceiling" : "Wall"}
                </p>
                <h3 className="font-display text-xl font-light">
                  <SplitName name={card.product.name} />
                </h3>
              </div>
            </Link>
          ))}
          <Link
            href={`/producto/${featured.product.id}`}
            className="group relative overflow-hidden bg-secondary"
            style={{ gridColumn: 3, gridRow: "1 / 3" }}
          >
            <img
              src={featured.image}
              alt={featured.product.name}
              className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-black/8 transition-colors duration-300 group-hover:bg-black/20" />
            <div className="absolute right-0 bottom-0 left-0 h-32 bg-gradient-to-t from-black/25 to-transparent" />
            <div className="absolute bottom-8 left-8 text-white">
              <p className="mb-2 text-[8px] tracking-[0.2em] uppercase opacity-55">Wall</p>
              <h3 className="font-display text-3xl font-light">
                <SplitName name={featured.product.name} />
              </h3>
            </div>
          </Link>
        </div>
      </section>
      ) : null}

      <section className="mx-auto max-w-[1800px] px-10 py-24 lg:px-20">
        <div className="grid items-center gap-16 lg:grid-cols-2">
          <div>
            <p className="mb-5 text-[9px] tracking-[0.3em] text-muted uppercase">Manufactura</p>
            <h2 className="font-display mb-7 text-4xl leading-[1.15] font-light lg:text-5xl">
              Fabricación de precisión
            </h2>
            <p className="mb-9 text-base leading-relaxed text-muted">
              Nuestra área de manufactura integra tecnología CNC, materiales certificados y
              control de calidad que garantizan precisión milimétrica en cada pieza.
            </p>
            {sections.sustentabilidad ? (
            <Link
              href="/sustentabilidad"
              className="group inline-flex items-center gap-2 bg-foreground px-7 py-3.5 text-sm text-white transition-opacity hover:opacity-80"
            >
              Conoce nuestra manufactura
              <ArrowRight size={14} className="transition-transform group-hover:translate-x-0.5" />
            </Link>
            ) : null}
          </div>
          <div className="relative h-[420px] overflow-hidden bg-secondary">
            <img
              src={assets.manufacturaStill}
              alt="Fabricación de precisión — Luft"
              className="h-full w-full object-cover"
            />
          </div>
        </div>
      </section>
    </main>
  );
}
