"use client";

import Link from "next/link";
import { useState } from "react";
import { ArrowRight } from "lucide-react";
import type { Project } from "@/lib/catalog";

const filters = [
  { id: "all", label: "Todos" },
  { id: "ceiling", label: "Ceiling" },
  { id: "wall", label: "Wall" },
] as const;

export function ProjectGrid({ projects }: { projects: Project[] }) {
  const [filter, setFilter] = useState<(typeof filters)[number]["id"]>("all");
  const visible =
    filter === "all" ? projects : projects.filter((project) => project.tags.includes(filter));

  return (
    <div className="mx-auto max-w-[1800px] px-10 py-16 lg:px-20">
      <p className="mb-3 text-[9px] tracking-[0.3em] text-muted uppercase">(Portafolio)</p>
      <h1 className="font-display mb-10 text-5xl font-light lg:text-7xl">Proyectos</h1>
      <div className="mb-10 flex border-b border-border">
        {filters.map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => setFilter(item.id)}
            className="-mb-px border-b-2 px-6 py-3 text-sm transition-all"
            style={{
              borderColor: filter === item.id ? "var(--foreground)" : "transparent",
              color: filter === item.id ? "var(--foreground)" : "var(--muted)",
            }}
          >
            {item.label}
          </button>
        ))}
      </div>
      <div className="grid grid-cols-1 gap-[15px] lg:grid-cols-3">
        {visible.map((project) => (
          <Link
            key={project.id}
            href={`/proyectos/${project.id}`}
            className={`group relative overflow-hidden ${project.wide ? "lg:col-span-2" : ""}`}
            style={{ height: project.wide ? 480 : 340 }}
          >
            <img
              src={project.imgSrc}
              alt={project.name}
              className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/15 to-transparent" />
            <div className="absolute right-7 bottom-6 left-7 flex items-end justify-between text-white">
              <div>
                <div className="mb-2 flex gap-1.5">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="bg-white/20 px-2 py-0.5 text-[7px] tracking-[0.2em] uppercase backdrop-blur-sm"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
                <p className="mb-1 text-[8px] tracking-[0.2em] uppercase opacity-55">
                  {project.location}
                </p>
                <h3 className="font-display text-2xl font-light">{project.name}</h3>
                <p className="mt-1 text-xs opacity-60">{project.soluciones}</p>
              </div>
              <ArrowRight
                size={18}
                className="shrink-0 opacity-0 transition-opacity group-hover:opacity-100"
              />
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
