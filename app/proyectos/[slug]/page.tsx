import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { projects } from "@/lib/catalog";
import { loadProject, loadProjects, requireSection } from "@/lib/public-content";

type Params = { slug: string };

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.id }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<Params>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = await loadProject(slug);
  return { title: project?.name ?? "Proyecto", description: project?.descripcion };
}

export default async function ProjectPage({ params }: { params: Promise<Params> }) {
  await requireSection("proyectos");
  const { slug } = await params;
  const [project, all] = await Promise.all([loadProject(slug), loadProjects()]);
  if (!project) notFound();
  const others = all.filter((item) => item.id !== project.id).slice(0, 4);
  const facts = [
    ["Ubicación", project.location],
    ["Diseño", project.diseno],
    project.constructora ? ["Constructora", project.constructora] : null,
    ["Panel acústico", project.panelAcustico],
    ["Soluciones", project.soluciones],
  ].filter((fact): fact is [string, string] => Boolean(fact));

  return (
    <main className="min-h-screen bg-background pt-16">
      <div className="mx-auto flex max-w-[1800px] items-center gap-2 border-b border-border px-10 py-5 text-muted lg:px-20">
        <Link href="/" className="text-xs hover:text-foreground">
          Inicio
        </Link>
        <span className="text-xs opacity-40">/</span>
        <Link href="/proyectos" className="text-xs hover:text-foreground">
          Proyectos
        </Link>
        <span className="text-xs opacity-40">/</span>
        <span className="text-xs text-foreground">{project.name}</span>
      </div>
      <div className="relative h-[520px] w-full bg-black">
        <img src={project.imgSrc} alt={project.name} className="h-full w-full object-cover opacity-90" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />
        <div className="absolute bottom-10 left-10 text-white lg:left-20">
          <p className="mb-2 text-[9px] tracking-[0.3em] uppercase opacity-60">{project.location}</p>
          <h1 className="font-display text-5xl leading-none font-light lg:text-7xl">{project.name}</h1>
        </div>
      </div>
      <div className="mx-auto grid max-w-[1800px] gap-20 px-10 py-20 lg:grid-cols-[1fr_340px] lg:px-20">
        <div>
          <p className="mb-5 text-[9px] tracking-[0.3em] text-muted uppercase">Sobre el proyecto</p>
          <p className="text-lg leading-relaxed">{project.descripcion}</p>
        </div>
        <div className="h-fit border border-border p-8">
          <p className="mb-6 text-[9px] tracking-[0.3em] text-muted uppercase">Ficha del proyecto</p>
          <div className="space-y-5">
            {facts.map(([label, value]) => (
              <div key={label} className="border-b border-border pb-4 last:border-b-0 last:pb-0">
                <p className="mb-1 text-[9px] tracking-[0.2em] text-muted uppercase">{label}</p>
                <p className="text-sm leading-relaxed">{value}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
      <div className="mx-auto max-w-[1800px] border-t border-border px-10 py-16 lg:px-20">
        <p className="mb-8 text-[9px] tracking-[0.3em] text-muted uppercase">Otros proyectos</p>
        <div className="grid grid-cols-2 gap-[15px] lg:grid-cols-4">
          {others.map((item) => (
            <Link key={item.id} href={`/proyectos/${item.id}`} className="group">
              <div className="relative aspect-[4/3] overflow-hidden">
                <img
                  src={item.imgSrc}
                  alt={item.name}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                <div className="absolute bottom-4 left-4 text-white">
                  <p className="mb-0.5 text-[8px] tracking-[0.2em] uppercase opacity-60">
                    {item.location}
                  </p>
                  <h3 className="font-display text-sm leading-tight font-light">{item.name}</h3>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </main>
  );
}
