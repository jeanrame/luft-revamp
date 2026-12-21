import type { Metadata } from "next";

export const metadata: Metadata = { title: "Cookies" };

export default function CookiesPage() {
  return (
    <main className="mx-auto min-h-screen max-w-3xl px-10 pt-32 pb-24 lg:px-0">
      <p className="mb-3 text-[9px] tracking-[0.3em] text-muted uppercase">Legal</p>
      <h1 className="font-display mb-8 text-5xl font-light">Cookies</h1>
      <div className="space-y-4 text-sm leading-relaxed text-muted">
        <p>
          Este sitio usa las cookies necesarias para que la navegación funcione. No instalamos
          publicidad de terceros.
        </p>
        <p>
          Si más adelante medimos visitas, lo haremos con una herramienta que puedas rechazar desde
          aquí.
        </p>
      </div>
    </main>
  );
}
