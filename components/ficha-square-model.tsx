"use client";

import dynamic from "next/dynamic";
import type { SquareKind, SquareSize } from "@/components/moducloud-square-view";

const ModucloudSquareView = dynamic(
  () => import("@/components/moducloud-square-view").then((mod) => mod.ModucloudSquareView),
  { ssr: false },
);

export function FichaSquareModel({
  swatch,
  label,
  kind,
  size,
}: {
  swatch: string;
  label: string;
  kind: SquareKind;
  size: SquareSize;
}) {
  return (
    <div className="relative h-[92mm] overflow-hidden bg-[#ede9e3]" data-ficha-model="">
      <ModucloudSquareView swatch={swatch} label={label} kind={kind} size={size} capture />
    </div>
  );
}
