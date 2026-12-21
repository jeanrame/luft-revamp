import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { assets } from "@/lib/catalog";
import { loadProjects, loadSections, requireSection } from "@/lib/public-content";

export const metadata: Metadata = { title: "Soluciones Acústicas" };

const steps = [
  {
    title: "Especificación técnica",
    desc: "Seleccionamos y combinamos los productos de nuestro catálogo según las necesidades acústicas reales del espacio — frecuencias, tiempos de reverberación, geometría y uso.",
  },
  {
    title: "Diseño de integración",
    desc: "Adaptamos cada producto a la estética del proyecto. Colores, acabados, geometría y disposición se definen junto con el equipo de diseño para que la acústica sea parte del concepto.",
  },
  {
    title: "Fabricación",
    desc: "Producimos cada pieza en nuestra planta con las dimensiones, materiales y acabados.",
  },
  {
    title: "Coordinación de instalación",
    desc: "Entregamos planos detallados y acompañamos la instalación para garantizar que el resultado en obra sea idéntico al diseño aprobado.",
  },
];

const featured = [
  { id: "compania-transporte", tipo: "Baffle Rack + Wall Panel" },
  { id: "aeropuerto-juan-santamaria", tipo: "Techos flotantes Moducloud" },
  { id: "oficinas-lg", tipo: "Sistema Macrocell integrado" },
];

export default async function SolucionesPage() {
  await requireSection("soluciones");
  const [projects, sections] = await Promise.all([loadProjects(), loadSections()]);
  const cards = featured.map((item) => ({
    ...item,
    project: projects.find((project) => project.id === item.id)!,
  }));

  return (
    <main className="min-h-screen pt-16">
      <section className="mx-auto max-w-[1800px] px-10 pt-20 pb-10 lg:px-20">
        <p className="mb-6 text-[9px] tracking-[0.35em] text-muted uppercase">Servicios</p>
        <h1 className="font-display max-w-4xl text-5xl leading-[1.1] font-light lg:text-7xl">
          Soluciones hechas para tu proyecto.
        </h1>
      </section>
      <section className="mx-auto max-w-[1800px] px-10 pb-8 lg:px-20">
        <p className="max-w-2xl text-lg leading-relaxed text-muted">
          Diseñamos soluciones acústicas personalizadas a partir de nuestra gama de productos
          estándar, adaptando cada sistema según las necesidades del espacio, el diseño y el
          desempeño acústico requerido.
        </p>
      </section>
      <section className="mx-auto max-w-[1800px] px-10 pb-16 lg:px-20">
        <div className="relative h-[520px] w-full overflow-hidden bg-secondary">
          <img
            src={assets.atlas}
            alt="Proyecto acústico Luft — instalación Moducloud"
            className="h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-br from-black/40 via-transparent to-black/60" />
          <div className="absolute top-12 left-12 text-white">
            <p className="mb-2 text-[9px] tracking-[0.3em] uppercase opacity-60">Proyecto real</p>
            <h2 className="font-display text-3xl font-light">Cada espacio, una solución única.</h2>
          </div>
          <div className="absolute right-12 bottom-10 max-w-sm text-right text-white">
            <p className="mb-1 text-base leading-snug opacity-90">
              Desde la especificación técnica hasta la entrega en obra,
            </p>
            <p className="mb-6 text-base leading-snug opacity-90">
              trabajamos contigo en cada etapa.
            </p>
            {sections.nosotros ? (
            <Link
              href="/nosotros#contacto"
              className="group inline-flex items-center gap-2 border border-white/60 px-6 py-3 text-sm transition-colors hover:bg-white hover:text-black"
            >
              Contáctanos
              <ArrowRight size={13} className="transition-transform group-hover:translate-x-0.5" />
            </Link>
            ) : null}
          </div>
        </div>
      </section>
      <section className="mx-auto max-w-[1800px] border-t border-border px-10 py-20 lg:px-20">
        <p className="mb-5 text-[9px] tracking-[0.35em] text-muted uppercase">
          (Proceso de consultoría)
        </p>
        <h2 className="font-display mb-14 text-3xl font-light lg:text-4xl">
          Un servicio completo, de principio a fin.
        </h2>
        <div className="grid grid-cols-1 gap-[15px] lg:grid-cols-2">
          {steps.map((step, index) => (
            <div key={step.title} className="border border-border p-8 transition-colors hover:border-foreground">
              <p className="font-display mb-5 text-[4.8rem] leading-none font-light">
                0{index + 1}
              </p>
              <h3 className="font-display mb-3 text-xl font-light">{step.title}</h3>
              <p className="text-sm leading-relaxed text-muted">{step.desc}</p>
            </div>
          ))}
        </div>
      </section>
      {sections.proyectos ? (
      <section className="mx-auto max-w-[1800px] border-t border-border px-10 py-20 lg:px-20">
        <div className="mb-10 flex items-baseline justify-between">
          <div>
            <p className="mb-4 text-[9px] tracking-[0.3em] text-muted uppercase">(Nuestro trabajo)</p>
            <h2 className="font-display text-3xl font-light lg:text-4xl">
              Proyectos que hablan por sí solos.
            </h2>
          </div>
          <Link href="/proyectos" className="text-sm text-muted hover:text-foreground">
            Ver todos
          </Link>
        </div>
        <div className="grid gap-[15px] md:grid-cols-3">
          {cards.map(({ project, tipo }) => (
            <Link key={project.id} href={`/proyectos/${project.id}`} className="group relative h-[340px] overflow-hidden">
              <img
                src={project.imgSrc}
                alt={project.name}
                className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/75 to-transparent" />
              <div className="absolute bottom-6 left-6 text-white">
                <p className="mb-1 text-[9px] tracking-[0.2em] uppercase opacity-70">{tipo}</p>
                <h3 className="font-display text-2xl font-light">{project.name}</h3>
              </div>
            </Link>
          ))}
        </div>
      </section>
      ) : null}
      <section className="border-t border-border">
        <div className="mx-auto grid max-w-[1800px] items-center gap-10 px-10 py-20 lg:grid-cols-[1fr_420px] lg:px-20">
          <h2 className="font-display text-5xl leading-[1.05] font-light lg:text-6xl">
            Trabaja con nosotros.
          </h2>
          <div className="space-y-4">
            {sections.nosotros ? (
            <Link
              href="/nosotros#contacto"
              className="group flex items-center justify-center gap-2 bg-foreground px-6 py-4 text-sm text-white hover:opacity-80"
            >
              Agenda una cita
              <ArrowRight size={14} className="transition-transform group-hover:translate-x-0.5" />
            </Link>
            ) : null}
            {sections.productos ? (
            <Link
              href="/productos"
              className="block border border-border px-6 py-4 text-center text-sm hover:border-foreground"
            >
              Explorar catálogo de productos
            </Link>
            ) : null}
          </div>
        </div>
      </section>
    </main>
  );
}
