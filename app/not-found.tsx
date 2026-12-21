import Link from "next/link";

export default function NotFound() {
  return (
    <main className="mx-auto flex min-h-screen max-w-3xl flex-col justify-center px-10 pt-16">
      <p className="mb-3 text-[9px] tracking-[0.3em] text-muted uppercase">404</p>
      <h1 className="font-display mb-6 text-5xl font-light">Esta página no está en el catálogo.</h1>
      <Link href="/" className="text-sm underline underline-offset-4">
        Volver al inicio
      </Link>
    </main>
  );
}
