"use client";

import Link from "next/link";
import { useState } from "react";
import type { Product } from "@/lib/catalog";

const tabs = [
  { id: "ceiling", label: "Ceiling" },
  { id: "wall", label: "Walls" },
  { id: "other", label: "Other Products" },
] as const;

export function Configurator({
  ceiling,
  wall,
  other,
}: {
  ceiling: Product[];
  wall: Product[];
  other: Product[];
}) {
  const groups: Record<(typeof tabs)[number]["id"], Product[]> = { ceiling, wall, other };
  const [tab, setTab] = useState<(typeof tabs)[number]["id"]>("ceiling");

  return (
    <div className="mx-auto max-w-[1800px] px-10 py-16 lg:px-20">
      <p className="mb-3 text-[9px] tracking-[0.3em] text-muted uppercase">Herramienta</p>
      <h1 className="font-display text-5xl font-light lg:text-7xl">Configurador</h1>
      <p className="mt-4 max-w-xl text-muted">Personaliza tu solución acústica.</p>
      <p className="mb-10 text-sm text-muted">
        Selecciona producto, acabado y color para obtener una cotización.
      </p>
      <div className="mb-8 flex border-b border-border">
        {tabs.map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => setTab(item.id)}
            className="-mb-px border-b-2 px-6 py-3 text-sm transition-all"
            style={{
              borderColor: tab === item.id ? "var(--foreground)" : "transparent",
              color: tab === item.id ? "var(--foreground)" : "var(--muted)",
            }}
          >
            {item.label}
          </button>
        ))}
      </div>
      <div className="grid grid-cols-2 gap-[15px] sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
        {groups[tab].map((product) => (
          <Link
            key={product.id}
            href={`/producto/${product.id}`}
            className="group overflow-hidden border border-border text-left transition-colors hover:border-foreground"
          >
            <div className="relative aspect-square overflow-hidden bg-secondary">
              <img
                src={product.coverImg}
                alt={product.name}
                className="absolute inset-0 h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
              />
            </div>
            <div className="px-4 py-3">
              <p className="mb-0.5 text-xs text-muted">{product.categoryLabel}</p>
              <p className="font-display text-sm leading-tight font-light">{product.name}</p>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
