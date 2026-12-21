import type { Metadata } from "next";
import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { SplitName } from "@/components/split-name";
import { loadFamily, loadProducts, productsIn, requireSection } from "@/lib/public-content";

type Params = { family: string };

export function generateStaticParams() {
  return ["baffles", "moducloud", "macrocell", "modugrid"].map((family) => ({ family }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<Params>;
}): Promise<Metadata> {
  const { family: id } = await params;
  const family = await loadFamily(id);
  return { title: family?.name ?? "Colección" };
}

export default async function FamilyPage({ params }: { params: Promise<Params> }) {
  await requireSection("productos");
  const { family: id } = await params;
  const [family, products] = await Promise.all([loadFamily(id), loadProducts()]);
  if (!family) notFound();
  const items = productsIn(family, products);
  if (family.category === "wall") {
    const first = items[0];
    if (!first) notFound();
    redirect(`/producto/${first.id}`);
  }
  if (family.category !== "ceiling") notFound();

  return (
    <main className="min-h-screen pt-16">
      <div className="mx-auto flex max-w-[1800px] items-center gap-2 border-b border-border px-10 py-5 text-muted lg:px-20">
        <Link href="/" className="text-xs hover:text-foreground">
          Inicio
        </Link>
        <span className="text-xs opacity-40">/</span>
        <Link href="/productos" className="text-xs hover:text-foreground">
          Productos
        </Link>
        <span className="text-xs opacity-40">/</span>
        <span className="text-xs text-foreground">{family.name}</span>
      </div>
      <div className="mx-auto max-w-[1800px] px-10 py-16 lg:px-20">
        <p className="mb-3 text-[9px] tracking-[0.3em] text-muted uppercase">
          Ceilings — Colección
        </p>
        <h1 className="font-display mb-4 text-5xl font-light lg:text-6xl">
          <SplitName name={family.name} />
        </h1>
        <p className="mb-12 max-w-xl text-sm leading-relaxed text-muted">{family.desc}</p>
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((product) => (
            <Link key={product.id} href={`/producto/${product.id}`} className="group">
              <div className="relative aspect-square overflow-hidden bg-secondary">
                <img
                  src={product.coverImg}
                  alt={product.name}
                  className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <h2 className="font-display mt-4 text-xl font-light">
                <SplitName name={product.name} />
              </h2>
              <p className="mt-1 text-sm text-muted">{product.desc}</p>
            </Link>
          ))}
        </div>
      </div>
    </main>
  );
}
