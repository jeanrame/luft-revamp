"use client";

import dynamic from "next/dynamic";
import { useState } from "react";
import { colors } from "@/lib/catalog";

const BaffleSlimView = dynamic(
  () => import("@/components/baffle-slim-view").then((mod) => mod.BaffleSlimView),
  { ssr: false },
);

const MODELS = new Set(["baffle-slim"]);

function initialSelection(disabled: unknown) {
  const blocked = new Set(
    Array.isArray(disabled) ? disabled.filter((item): item is string => typeof item === "string") : [],
  );
  return new Set<string>(colors.map((color) => color.label).filter((label) => !blocked.has(label)));
}

export function ColorAvailability({
  name,
  label,
  help,
  stored,
  slug,
  canEdit,
}: {
  name: string;
  label: string;
  help?: string;
  stored: unknown;
  slug: string;
  canEdit: boolean;
}) {
  const [enabled, setEnabled] = useState(() => initialSelection(stored));
  const [preview, setPreview] = useState(() => colors.find((color) => initialSelection(stored).has(color.label))?.label ?? "");
  const hasModel = MODELS.has(slug);
  const previewColor = colors.find((color) => color.label === preview && enabled.has(color.label));

  function toggle(label: string) {
    const turningOff = enabled.has(label);
    const next = new Set(enabled);
    if (turningOff) next.delete(label);
    else next.add(label);
    setEnabled(next);
    if (!turningOff) {
      setPreview(label);
      return;
    }
    if (preview === label) {
      setPreview(colors.find((color) => next.has(color.label))?.label ?? "");
    }
  }

  return (
    <fieldset className="md:col-span-2">
      <legend className="text-sm font-medium text-zinc-800">{label}</legend>
      {help ? <p className="mt-1 text-xs text-zinc-500">{help}</p> : null}
      <div className={`mt-3 grid gap-4 ${hasModel ? "md:grid-cols-[1fr_280px]" : ""}`}>
        <div className="flex flex-wrap gap-2">
          {colors.map((color) => {
            const active = enabled.has(color.label);
            const selected = previewColor?.label === color.label;
            return (
              <div
                key={color.label}
                className={`flex items-center gap-2 border px-2 py-1.5 text-xs ${
                  selected ? "border-zinc-900" : "border-zinc-200"
                }`}
              >
                <input
                  id={`${name}-${color.label}`}
                  type="checkbox"
                  name={name}
                  value={color.label}
                  checked={active}
                  disabled={!canEdit}
                  onChange={() => toggle(color.label)}
                  className="size-4 accent-zinc-900"
                />
                <button
                  type="button"
                  title={color.label}
                  onClick={() => {
                    if (!active) {
                      if (canEdit) toggle(color.label);
                      return;
                    }
                    setPreview(color.label);
                  }}
                  className="relative h-7 w-7 shrink-0 overflow-hidden border border-zinc-200"
                >
                  <img src={color.swatch} alt="" className="absolute inset-0 h-full w-full object-cover" />
                </button>
                <label htmlFor={`${name}-${color.label}`} className="text-zinc-700">
                  {color.label}
                </label>
              </div>
            );
          })}
        </div>
        {hasModel ? (
          <div>
            <div className="relative aspect-square overflow-hidden bg-[#ede9e3]">
              {previewColor ? (
                <BaffleSlimView swatch={previewColor.swatch} label={previewColor.label} />
              ) : (
                <p className="absolute inset-0 flex items-center justify-center px-6 text-center text-xs text-zinc-500">
                  Marca un color para ver el modelo.
                </p>
              )}
            </div>
            <p className="mt-2 text-[11px] text-zinc-500">Vista previa del sitio. El modelo de este producto es el Baffle Slim.</p>
          </div>
        ) : null}
      </div>
    </fieldset>
  );
}
