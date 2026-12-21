import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ProductDetail } from "@/components/product-detail";
import { products } from "@/lib/catalog";
import { loadColors, loadProduct, loadProducts, loadSections, requireSection } from "@/lib/public-content";

type Params = { slug: string };

export function generateStaticParams() {
  return products.map((product) => ({ slug: product.id }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<Params>;
}): Promise<Metadata> {
  const { slug } = await params;
  const product = await loadProduct(slug);
  return {
    title: product?.name ?? "Producto",
    description: product?.desc,
  };
}

export default async function ProductPage({ params }: { params: Promise<Params> }) {
  await requireSection("productos");
  const { slug } = await params;
  const [product, all, colors, sections] = await Promise.all([loadProduct(slug), loadProducts(), loadColors(), loadSections()]);
  if (!product) notFound();
  const related = all.filter((item) => item.id !== product.id).slice(0, 3);
  return <ProductDetail product={product} related={related} colors={colors} showConfigurator={sections.configurador} />;
}
