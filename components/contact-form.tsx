"use client";

import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { useActionState, useState } from "react";
import { submitContact } from "@/app/contacto-action";

const projectTypes = ["Residencial", "Contract", "Hospitality", "Otro"];

export function ContactForm({
  initialInterest = "",
  initialColor = "",
  productNames,
}: {
  initialInterest?: string;
  initialColor?: string;
  productNames: string[];
}) {
  const [state, action, pending] = useActionState(submitContact, null);
  const [interest, setInterest] = useState(initialInterest);
  const [projectType, setProjectType] = useState("");
  const color = interest === initialInterest ? initialColor : "";

  if (state?.ok) {
    return (
      <div className="border border-border p-10 text-center">
        <p className="font-display mb-3 text-2xl font-light">¡Gracias!</p>
        <p className="text-sm text-muted">
          Recibimos tu mensaje. Un especialista Luft te contactará pronto.
        </p>
      </div>
    );
  }

  return (
    <form className="space-y-5 border border-border p-8" action={action}>
      <input type="text" name="website" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden="true" />
      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="Nombre" name="nombre" placeholder="Tu nombre" required />
        <Field label="Correo" name="email" type="email" placeholder="tu@empresa.com" required />
      </div>
      <Field label="Empresa" name="empresa" placeholder="Tu empresa" />
      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="Ciudad" name="ciudad" placeholder="Ciudad de México" required />
        <Field label="País" name="pais" placeholder="México" required />
      </div>
      <label className="block">
        <span className="mb-2 block text-[9px] tracking-[0.2em] text-muted uppercase">
          Tipo de proyecto
        </span>
        <select
          name="tipo"
          required
          value={projectType}
          onChange={(event) => setProjectType(event.target.value)}
          className="w-full border border-border bg-transparent px-3 py-3 text-sm outline-none focus:border-foreground"
        >
          <option value="" disabled>
            Selecciona una opción
          </option>
          {projectTypes.map((type) => (
            <option key={type}>{type}</option>
          ))}
        </select>
      </label>
      {projectType === "Otro" ? (
        <Field
          label="Especifica el tipo de proyecto"
          name="tipo_otro"
          placeholder="Describe el tipo de proyecto"
          required
          maxLength={120}
        />
      ) : null}
      <label className="block">
        <span className="mb-2 block text-[9px] tracking-[0.2em] text-muted uppercase">
          Artículo de interés
        </span>
        <select
          name="interes"
          value={interest}
          onChange={(event) => setInterest(event.target.value)}
          className="w-full border border-border bg-transparent px-3 py-3 text-sm outline-none focus:border-foreground"
        >
          <option value="">Selecciona un producto (opcional)</option>
          {productNames.map((name) => (
            <option key={name} value={name}>
              {name}
            </option>
          ))}
        </select>
      </label>
      {color ? (
        <p className="text-sm text-muted">
          Color: <span className="text-foreground">{color}</span>
        </p>
      ) : null}
      <input type="hidden" name="color" value={color} />
      <label className="flex items-start gap-3 text-sm leading-relaxed text-muted">
        <input
          name="privacidad"
          type="checkbox"
          value="1"
          required
          className="mt-1 size-4 accent-foreground"
        />
        <span>
          Acepto que Luft trate mis datos para responder a esta solicitud, según el{" "}
          <Link href="/privacidad" className="text-foreground underline underline-offset-2">
            aviso de privacidad
          </Link>
          .
        </span>
      </label>
      {state && !state.ok ? <p className="text-sm text-red-700">{state.error}</p> : null}
      <button
        type="submit"
        disabled={pending}
        className="group flex w-full items-center justify-center gap-2 bg-foreground py-4 text-sm text-white transition-opacity hover:opacity-80 disabled:opacity-60"
      >
        {pending ? "Enviando…" : "Enviar mensaje"}
        <ArrowRight size={14} className="transition-transform group-hover:translate-x-0.5" />
      </button>
    </form>
  );
}

function Field({
  label,
  name,
  placeholder,
  required,
  type = "text",
  maxLength,
}: {
  label: string;
  name: string;
  placeholder: string;
  required?: boolean;
  type?: string;
  maxLength?: number;
}) {
  return (
    <label className="block">
      <span className="mb-2 block text-[9px] tracking-[0.2em] text-muted uppercase">{label}</span>
      <input
        name={name}
        type={type}
        required={required}
        maxLength={maxLength}
        placeholder={placeholder}
        className="w-full border border-border bg-transparent px-3 py-3 text-sm outline-none placeholder:text-muted/70 focus:border-foreground"
      />
    </label>
  );
}
