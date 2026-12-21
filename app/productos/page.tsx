import type { Metadata } from "next";
import { ProductCatalog } from "@/components/product-catalog";
import { loadFamilies, requireSection } from "@/lib/public-content";

export const metadata: Metadata = { title: "Productos" };

export default async function ProductosPage() {
  await requireSection("productos");
  const families = await loadFamilies();
  return (
    <main className="min-h-screen pt-16">
      <ProductCatalog
        ceiling={families.filter((family) => family.category === "ceiling")}
        wall={families.filter((family) => family.category === "wall")}
      />
    </main>
  );
}
