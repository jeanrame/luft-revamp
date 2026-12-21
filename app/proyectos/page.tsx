import type { Metadata } from "next";
import { ProjectGrid } from "@/components/project-grid";
import { loadProjects, requireSection } from "@/lib/public-content";

export const metadata: Metadata = { title: "Proyectos" };

export default async function ProyectosPage() {
  await requireSection("proyectos");
  const projects = await loadProjects();
  return (
    <main className="min-h-screen pt-16">
      <ProjectGrid projects={projects} />
    </main>
  );
}
