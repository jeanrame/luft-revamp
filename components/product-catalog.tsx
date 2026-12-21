"use client";

import Link from "next/link";
import { useState } from "react";
import { ArrowRight } from "lucide-react";
import { SplitName } from "@/components/split-name";
import { assets, type Family } from "@/lib/catalog";

const filters = [
  { id: "all", label: "Todos" },
  { id: "ceiling", label: "Ceilings" },
  { id: "wall", label: "Walls" },
] as const;

export function ProductCatalog({ ceiling, wall }: { ceiling: Family[]; wall: Family[] }) {
  const [filter, setFilter] = useState<(typeof filters)[number]["id"]>("all");

  return (
    <div className="mx-auto max-w-[1800px] px-10 py-16 lg:px-20">
      <div className="mb-12">
        <p className="mb-3 text-[9px] tracking-[0.3em] text-muted uppercase">Catálogo</p>
        <h1 className="font-display text-5xl font-light lg:text-7xl">Productos</h1>
      </div>
      <div className="mb-14 flex border-b border-border">
        {filters.map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => setFilter(item.id)}
            className="-mb-px border-b-2 px-6 py-3 transition-all"
            style={{
              fontSize: item.id === "all" ? "0.875rem" : "1.05rem",
              fontWeight: item.id === "all" ? 400 : 500,
              borderColor: filter === item.id ? "var(--foreground)" : "transparent",
              color: filter === item.id ? "var(--foreground)" : "var(--muted)",
            }}
          >
            {item.label}
          </button>
        ))}
      </div>
      <div
        className="grid gap-[15px]"
        style={{ gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))" }}
      >
        {filter !== "wall" &&
          ceiling.map((family) => (
            <FamilyCard key={family.id} family={family} href={`/productos/${family.id}`} badge="Ceiling" />
          ))}
        {filter === "all" && (
          <button type="button" onClick={() => setFilter("wall")} className="group cursor-pointer text-left">
            <div className="relative aspect-[4/3] overflow-hidden bg-secondary">
              <img
                src={assets.wallsCover}
                alt="Walls"
                className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <span className="absolute top-3 left-3 bg-background/90 px-2.5 py-1 text-[10px] tracking-[0.2em] uppercase backdrop-blur-sm">
                Wall
              </span>
            </div>
            <div className="pt-4 pb-5">
              <h3 className="font-display mb-1 text-xl font-light">
                <span className="font-body font-light opacity-60">(Walls)</span>
              </h3>
              <p className="text-sm text-muted">
                Paneles y revestimientos acústicos murales: Wall Panel, Wall Acustile y Wall 3D.
              </p>
            </div>
          </button>
        )}
        {filter === "wall" &&
          wall.map((family) => (
            <FamilyCard
              key={family.id}
              family={family}
              href={`/producto/${family.productIds[0]}`}
              badge="Wall"
            />
          ))}
      </div>
    </div>
  );
}

function FamilyCard({
  family,
  href,
  badge,
}: {
  family: Family;
  href: string;
  badge: string;
}) {
  return (
    <Link href={href} className="group">
      <div className="relative aspect-[4/3] overflow-hidden bg-secondary">
        <img
          src={family.coverImg}
          alt={family.name}
          className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-black/0 transition-colors duration-300 group-hover:bg-black/10" />
        <span className="absolute top-3 left-3 bg-background/90 px-2.5 py-1 text-[10px] tracking-[0.2em] uppercase backdrop-blur-sm">
          {badge}
        </span>
        <ArrowRight
          size={16}
          className="absolute top-4 right-4 text-white opacity-0 drop-shadow-md transition-opacity duration-300 group-hover:opacity-100"
        />
      </div>
      <div className="pt-4 pb-5">
        <h3 className="font-display mb-1 text-xl font-light">
          <SplitName name={family.name} />
        </h3>
        <p className="text-sm text-muted">{family.desc}</p>
      </div>
    </Link>
  );
}
