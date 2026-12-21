import type { Metadata } from "next";
import { Configurator } from "@/components/configurator";
import { loadProducts, productsByCategory, requireSection } from "@/lib/public-content";

export const metadata: Metadata = { title: "Configurador" };

export default async function ConfiguradorPage() {
  await requireSection("configurador");
  const groups = productsByCategory(await loadProducts());
  return (
    <main className="min-h-screen pt-16">
      <Configurator ceiling={groups.ceiling} wall={groups.wall} other={groups.other} />
    </main>
  );
}
