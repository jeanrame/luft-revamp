"use client";

import { useState, useTransition } from "react";
import { uploadMedia } from "@/app/admin/content-actions";
import { FieldShell, Input, Notice } from "@/components/admin/ui";
import type { MediaValue } from "@/cms/text";

function filenameAlt(name: string) {
  return name.replace(/\.[^.]+$/, "").replace(/[-_]+/g, " ");
}

export function MediaField({
  name,
  label,
  help,
  initial,
  disabled,
}: {
  name: string;
  label: string;
  help?: string;
  initial: MediaValue | null;
  disabled?: boolean;
}) {
  const [asset, setAsset] = useState<MediaValue | null>(initial);
  const [alt, setAlt] = useState(initial?.alt ?? "");
  const [error, setError] = useState<string | null>(null);
  const [pending, startTransition] = useTransition();
  const altId = `${name}__alt`;

  return (
    <FieldShell label={label} help={help}>
      <input type="hidden" name={`${name}__id`} value={asset?.id ?? ""} />
      <input type="hidden" name={`${name}__url`} value={asset?.url ?? ""} />
      {asset?.url ? (
        <img src={asset.url} alt={alt || label} className="mb-3 h-40 w-full rounded-md object-cover" />
      ) : null}
      <input
        type="file"
        aria-label={`Subir ${label.toLowerCase()}`}
        accept="image/jpeg,image/png,image/webp,image/gif"
        disabled={disabled || pending}
        className="block w-full text-sm text-zinc-600 file:mr-3 file:rounded-md file:border-0 file:bg-zinc-900 file:px-3 file:py-2 file:text-sm file:text-white"
        onChange={(event) => {
          const file = event.target.files?.[0];
          if (!file) return;
          const body = new FormData();
          body.set("file", file);
          body.set("alt", alt.trim() || filenameAlt(file.name));
          startTransition(async () => {
            setError(null);
            const result = await uploadMedia(body);
            if (!result.ok) {
              setError(result.error);
              return;
            }
            const nextAlt = alt.trim() || result.alt;
            setAlt(nextAlt);
            setAsset({ id: result.id, url: result.url, alt: nextAlt });
          });
        }}
      />
      <div className="mt-3">
        <label htmlFor={altId} className="mb-1.5 block text-sm font-medium text-zinc-800">
          Texto alternativo
        </label>
        <Input
          id={altId}
          name={altId}
          value={alt}
          maxLength={180}
          disabled={disabled}
          placeholder="Qué se ve en la imagen"
          onChange={(event) => {
            const value = event.target.value;
            setAlt(value);
            setAsset((current) => (current ? { ...current, alt: value } : current));
          }}
        />
        <p className="mt-1.5 text-xs text-zinc-500">
          Describe la imagen para quien no la ve y para los buscadores. Puedes escribirlo antes de subir el archivo.
        </p>
      </div>
      {pending ? <p className="text-xs text-zinc-500">Subiendo…</p> : null}
      {error ? <Notice tone="red">{error}</Notice> : null}
    </FieldShell>
  );
}
