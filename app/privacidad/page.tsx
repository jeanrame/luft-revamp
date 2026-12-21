import type { Metadata } from "next";

export const metadata: Metadata = { title: "Privacidad" };

export default function PrivacidadPage() {
  return (
    <main className="mx-auto min-h-screen max-w-3xl px-10 pt-32 pb-24 lg:px-0">
      <p className="mb-3 text-[9px] tracking-[0.3em] text-muted uppercase">Legal</p>
      <h1 className="font-display mb-8 text-5xl font-light">Privacidad</h1>
      <div className="space-y-4 text-sm leading-relaxed text-muted">
        <p>
          Luft Acoustic Solutions trata los datos del formulario de contacto — nombre, correo,
          empresa, tipo de proyecto, producto de interés, color, ciudad y país — solo para
          responder a tu solicitud y dar seguimiento comercial.
        </p>
        <p>
          No vendemos esa información. Puedes pedir acceso, corrección o eliminación escribiendo a
          hola@luft.eu.
        </p>
      </div>
    </main>
  );
}
