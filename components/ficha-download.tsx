"use client";

import { Download } from "lucide-react";
import { useState } from "react";

async function waitForModel() {
  if (!document.querySelector("[data-ficha-model]")) return;
  const start = Date.now();
  while (!document.querySelector(".ficha-sheet canvas") && Date.now() - start < 12000) {
    await new Promise((resolve) => setTimeout(resolve, 150));
  }
  if (document.querySelector(".ficha-sheet canvas")) {
    await new Promise((resolve) => setTimeout(resolve, 900));
  }
}

async function replaceCanvases(root: HTMLElement) {
  const restores: Array<() => void> = [];
  const images: HTMLImageElement[] = [];

  for (const canvas of root.querySelectorAll("canvas")) {
    const image = document.createElement("img");
    image.src = canvas.toDataURL("image/png");
    image.alt = "";
    image.style.width = `${canvas.clientWidth}px`;
    image.style.height = `${canvas.clientHeight}px`;
    image.style.display = "block";
    canvas.insertAdjacentElement("afterend", image);
    const previous = canvas.style.display;
    canvas.style.display = "none";
    images.push(image);
    restores.push(() => {
      image.remove();
      canvas.style.display = previous;
    });
  }

  await Promise.all(images.map((image) => image.decode()));
  return () => restores.forEach((restore) => restore());
}

export function FichaDownload({ filename }: { filename: string }) {
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function download() {
    setBusy(true);
    setError(null);
    try {
      await waitForModel();
      const [{ default: html2canvas }, { jsPDF }] = await Promise.all([import("html2canvas"), import("jspdf")]);
      const sheets = [...document.querySelectorAll<HTMLElement>(".ficha-sheet")];
      const pdf = new jsPDF({ unit: "mm", format: "a4", orientation: "portrait" });
      for (let index = 0; index < sheets.length; index += 1) {
        const sheet = sheets[index];
        const restore = await replaceCanvases(sheet);
        let shot: HTMLCanvasElement;
        try {
          shot = await html2canvas(sheet, {
            scale: 2,
            useCORS: true,
            backgroundColor: "#f7f4ef",
            logging: false,
          });
        } finally {
          restore();
        }
        if (index > 0) pdf.addPage();
        const ratio = shot.height / shot.width;
        const pageRatio = 297 / 210;
        if (ratio <= pageRatio + 0.03) {
          pdf.addImage(shot.toDataURL("image/jpeg", 0.92), "JPEG", 0, 0, 210, 297);
        } else {
          const height = Math.min(297, 210 * ratio);
          const width = height / ratio;
          pdf.addImage(shot.toDataURL("image/jpeg", 0.92), "JPEG", (210 - width) / 2, 0, width, height);
        }
      }
      pdf.save(filename);
    } catch {
      setError("No se pudo descargar la ficha.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="flex flex-col items-end gap-1">
      <button
        type="button"
        onClick={download}
        disabled={busy}
        className="inline-flex items-center gap-2 bg-foreground px-4 py-2 text-xs tracking-[0.16em] text-background uppercase disabled:opacity-60"
      >
        <Download size={14} aria-hidden="true" />
        {busy ? "Preparando…" : "Descargar PDF"}
      </button>
      {error ? <p className="text-xs text-red-700">{error}</p> : null}
    </div>
  );
}
