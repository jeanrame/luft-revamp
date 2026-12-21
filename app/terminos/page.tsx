import type { Metadata } from "next";

export const metadata: Metadata = { title: "Términos" };

export default function TerminosPage() {
  return (
    <main className="mx-auto min-h-screen max-w-3xl px-10 pt-32 pb-24 lg:px-0">
      <p className="mb-3 text-[9px] tracking-[0.3em] text-muted uppercase">Legal</p>
      <h1 className="font-display mb-8 text-5xl font-light">Términos</h1>
      <div className="space-y-4 text-sm leading-relaxed text-muted">
        <p>
          El catálogo, las fichas técnicas y las imágenes de este sitio describen la gama Luft.
          Medidas, NRC y acabados finales se confirman en la cotización de cada proyecto.
        </p>
        <p>
          El configurador ayuda a explorar producto, color y sistema. No constituye una orden de
          compra ni un precio cerrado.
        </p>
      </div>
    </main>
  );
}
