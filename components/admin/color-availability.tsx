"use client";

import dynamic from "next/dynamic";
import { useRef, useState, useTransition } from "react";
import { addPaletteColor, removePaletteColor } from "@/app/admin/content-actions";
import { Button, Input, Notice, Select } from "@/components/admin/ui";
import { colorCategories, getProduct, type ColorCategory, type Swatch } from "@/lib/catalog";

const BaffleSlimView = dynamic(
  () => import("@/components/baffle-slim-view").then((mod) => mod.BaffleSlimView),
  { ssr: false },
);

const ModucloudSquareView = dynamic(
  () => import("@/components/moducloud-square-view").then((mod) => mod.ModucloudSquareView),
  { ssr: false },
);

const MODEL_NOTE: Record<string, string> = {
  "baffle-slim": "Vista previa del sitio. Modelo 3D del Baffle Slim.",
  "moducloud-square": "Vista previa del sitio. Modelo 3D de Moducloud Square.",
};

function initialSelection(palette: Swatch[], disabled: unknown) {
  const blocked = new Set(
    Array.isArray(disabled) ? disabled.filter((item): item is string => typeof item === "string") : [],
  );
  return new Set(palette.map((color) => color.label).filter((label) => !blocked.has(label)));
}

export function ColorAvailability({
  name,
  label,
  help,
  stored,
  slug,
  canEdit,
  palette: initialPalette,
}: {
  name: string;
  label: string;
  help?: string;
  stored: unknown;
  slug: string;
  canEdit: boolean;
  palette: Swatch[];
}) {
  const [palette, setPalette] = useState(initialPalette);
  const [enabled, setEnabled] = useState(() => initialSelection(initialPalette, stored));
  const [preview, setPreview] = useState(
    () => initialPalette.find((color) => initialSelection(initialPalette, stored).has(color.label))?.label ?? "",
  );
  const [colorName, setColorName] = useState("");
  const [category, setCategory] = useState<ColorCategory>("essential");
  const [fileName, setFileName] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [pending, startTransition] = useTransition();
  const fileRef = useRef<HTMLInputElement>(null);
  const previewColor = palette.find((color) => color.label === preview && enabled.has(color.label));
  const productImage = getProduct(slug)?.imgSrc ?? "";
  const modelNote = MODEL_NOTE[slug] ?? "Este producto todavía no tiene modelo 3D. Se muestra la foto del catálogo.";

  function toggle(nextLabel: string) {
    const turningOff = enabled.has(nextLabel);
    const next = new Set(enabled);
    if (turningOff) next.delete(nextLabel);
    else next.add(nextLabel);
    setEnabled(next);
    if (!turningOff) {
      setPreview(nextLabel);
      return;
    }
    if (preview === nextLabel) {
      setPreview(palette.find((color) => next.has(color.label))?.label ?? "");
    }
  }

  function addColor() {
    const file = fileRef.current?.files?.[0];
    if (!colorName.trim()) {
      setError("Escribe el nombre del color.");
      return;
    }
    if (!file) {
      setError("Elige la foto del fieltro.");
      return;
    }
    const body = new FormData();
    body.set("label", colorName);
    body.set("category", category);
    body.set("file", file);
    body.set("alt", colorName.trim());
    startTransition(async () => {
      setError(null);
      const result = await addPaletteColor(body);
      if (!result.ok) {
        setError(result.error);
        return;
      }
      setPalette((current) => [...current, result.color]);
      setEnabled((current) => new Set(current).add(result.color.label));
      setPreview(result.color.label);
      setColorName("");
      setFileName("");
      if (fileRef.current) fileRef.current.value = "";
    });
  }

  function removeColor(swatch: Swatch) {
    startTransition(async () => {
      setError(null);
      const result = await removePaletteColor(swatch.label);
      if (!result.ok) {
        setError(result.error);
        return;
      }
      setPalette((current) => current.filter((color) => color.label !== swatch.label));
      setEnabled((current) => {
        const next = new Set(current);
        next.delete(swatch.label);
        return next;
      });
      if (preview === swatch.label) {
        setPreview(palette.find((color) => color.label !== swatch.label && enabled.has(color.label))?.label ?? "");
      }
    });
  }

  return (
    <fieldset className="md:col-span-2">
      <legend className="text-sm font-medium text-zinc-800">{label}</legend>
      {help ? <p className="mt-1 text-xs text-zinc-500">{help}</p> : null}
      <div className="mt-3 grid gap-4 md:grid-cols-[1fr_280px]">
        <div>
          <div className="space-y-4">
            {colorCategories.map((group) => {
              const items = palette.filter((color) => color.category === group.id);
              if (!items.length) return null;
              return (
                <div key={group.id}>
                  <p className="mb-2 text-[11px] font-medium tracking-[0.16em] text-zinc-500 uppercase">{group.label}</p>
                  <div className="flex flex-wrap gap-2">
                    {items.map((color) => {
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
                          {color.custom && canEdit ? (
                            <button
                              type="button"
                              className="text-zinc-400 hover:text-zinc-900"
                              disabled={pending}
                              onClick={() => removeColor(color)}
                            >
                              Quitar
                            </button>
                          ) : null}
                        </div>
                      );
                    })}
                  </div>
                </div>
              );
            })}
          </div>
          {canEdit ? (
            <div className="mt-4 border-t border-zinc-200 pt-4">
              <p className="text-sm font-medium text-zinc-800">Agregar color</p>
              <div className="mt-2 flex flex-wrap items-end gap-2">
                <label className="flex min-w-40 flex-1 flex-col gap-1.5 text-xs text-zinc-500">
                  Nombre
                  <Input
                    value={colorName}
                    maxLength={40}
                    disabled={pending}
                    placeholder="Verde olivo"
                    onChange={(event) => setColorName(event.target.value)}
                    onKeyDown={(event) => {
                      if (event.key === "Enter") event.preventDefault();
                    }}
                  />
                </label>
                <label className="flex w-36 flex-col gap-1.5 text-xs text-zinc-500">
                  Categoría
                  <Select value={category} disabled={pending} onChange={(event) => setCategory(event.target.value as ColorCategory)}>
                    {colorCategories.map((group) => (
                      <option key={group.id} value={group.id}>
                        {group.label}
                      </option>
                    ))}
                  </Select>
                </label>
                <label className="flex min-w-48 flex-col gap-1.5 text-xs text-zinc-500">
                  Foto del fieltro
                  <input
                    ref={fileRef}
                    type="file"
                    accept="image/jpeg,image/png,image/webp,image/gif"
                    disabled={pending}
                    className="block h-9 w-full text-sm text-zinc-600 file:mr-3 file:h-9 file:rounded-md file:border-0 file:bg-zinc-100 file:px-3 file:text-sm file:text-zinc-900"
                    onChange={(event) => setFileName(event.target.files?.[0]?.name ?? "")}
                  />
                </label>
                <Button type="button" onClick={addColor} disabled={pending}>
                  {pending ? "Subiendo…" : "Agregar"}
                </Button>
              </div>
              {fileName ? <p className="mt-1 text-xs text-zinc-500">{fileName}</p> : null}
              <p className="mt-2 text-xs text-zinc-500">
                Un recorte del material, sin el producto ni el fondo. Esa foto se usa en el recuadro y en el modelo.
              </p>
              {error ? (
                <div className="mt-2">
                  <Notice tone="red">{error}</Notice>
                </div>
              ) : null}
            </div>
          ) : null}
        </div>
        <div>
          <div className="relative aspect-square overflow-hidden bg-[#ede9e3]">
            {slug === "baffle-slim" && previewColor ? (
              <BaffleSlimView swatch={previewColor.swatch} label={previewColor.label} />
            ) : slug === "moducloud-square" && previewColor ? (
              <ModucloudSquareView swatch={previewColor.swatch} label={previewColor.label} kind="BO" size="120" />
            ) : productImage ? (
              <img src={productImage} alt="" className="absolute inset-0 h-full w-full object-cover" />
            ) : (
              <p className="absolute inset-0 flex items-center justify-center px-6 text-center text-xs text-zinc-500">
                Marca un color para ver el modelo.
              </p>
            )}
          </div>
          <p className="mt-2 text-[11px] text-zinc-500">{modelNote}</p>
        </div>
      </div>
    </fieldset>
  );
}
