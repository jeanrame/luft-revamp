"use client";

import { Suspense, useLayoutEffect, useMemo } from "react";
import { OrbitControls, useTexture } from "@react-three/drei";
import { Canvas, useLoader } from "@react-three/fiber";
import {
  Box3,
  DoubleSide,
  FrontSide,
  Mesh,
  MeshBasicMaterial,
  MeshStandardMaterial,
  RepeatWrapping,
  SRGBColorSpace,
  Vector3,
  type Group,
  type Material,
  type Texture,
} from "three";
import { OBJLoader } from "three/examples/jsm/loaders/OBJLoader.js";

export type SquareKind = "SL" | "BO";
export type SquareSize = "60" | "80" | "100" | "120";

const FILES: Record<SquareKind, Record<SquareSize, string>> = {
  SL: {
    "60": "MC-SL-SQ-S-01.obj",
    "80": "MC-SL-SQ-S-02.obj",
    "100": "MC-SL-SQ-S-03.obj",
    "120": "MC-SL-SQ-S-04.obj",
  },
  BO: {
    "60": "MC-BO-SQ-S-01.obj",
    "80": "MC-BO-SQ-S-02.obj",
    "100": "MC-BO-SQ-S-03.obj",
    "120": "MC-BO-SQ-S-04.obj",
  },
};

const DEPTH: Record<SquareKind, string> = {
  SL: "1.2 cm",
  BO: "6 cm",
};

function feltMaterial(name: string, texture: Texture) {
  return new MeshStandardMaterial({
    name,
    map: texture,
    color: "#ffffff",
    roughness: 0.94,
    metalness: 0,
    side: DoubleSide,
  });
}

function metalMaterial(name: string) {
  return new MeshBasicMaterial({
    name,
    color: "#c5c8cc",
    side: FrontSide,
  });
}

function prepare(source: Group, texture: Texture) {
  const root = source.clone(true);
  root.traverse((child) => {
    if (!(child instanceof Mesh)) return;
    const current = child.material;
    const list = Array.isArray(current) ? current : [current];
    const next = list.map((material: Material) =>
      material.name === "Metal" ? metalMaterial(material.name) : feltMaterial(material.name, texture),
    );
    child.material = Array.isArray(current) ? next : next[0];
  });
  root.scale.setScalar(0.01);
  root.updateMatrixWorld(true);
  const box = new Box3().setFromObject(root);
  const center = box.getCenter(new Vector3());
  root.position.set(-center.x, -box.min.y, -center.z);
  return root;
}

function Cloud({ url, swatch, span }: { url: string; swatch: string; span: number }) {
  const source = useLoader(OBJLoader, url);
  const texture = useTexture(swatch);

  useLayoutEffect(() => {
    texture.wrapS = RepeatWrapping;
    texture.wrapT = RepeatWrapping;
    texture.repeat.set(span * 6.5, span * 6.5);
    texture.colorSpace = SRGBColorSpace;
    texture.anisotropy = 8;
    texture.needsUpdate = true;
  }, [span, texture]);

  const model = useMemo(() => prepare(source, texture), [source, texture]);

  return <primitive object={model} />;
}

export function ModucloudSquareView({
  swatch,
  label,
  kind,
  size,
  capture = false,
}: {
  swatch: string;
  label: string;
  kind: SquareKind;
  size: SquareSize;
  capture?: boolean;
}) {
  const file = FILES[kind][size];
  const span = Number(size) / 100;
  const reach = Math.max(1.7, span * 2.35);
  const camera = {
    position: [reach * 0.78, -0.72, reach * 0.88] as [number, number, number],
    fov: 30,
  };

  return (
    <div className="absolute inset-0" role="img" aria-label={`Moducloud Square ${size} cm ${kind} en ${label}. Modelo 3D, arrastra para girar.`}>
      <Canvas key={`${kind}-${size}-${swatch}`} camera={camera} dpr={[1, 1.5]} gl={{ antialias: true, preserveDrawingBuffer: capture }}>
        <color attach="background" args={["#ede9e3"]} />
        <ambientLight intensity={0.95} />
        <directionalLight position={[2.2, 2.4, 1.6]} intensity={1.35} />
        <directionalLight position={[-1.6, 0.4, -1.2]} intensity={0.4} />
        <Suspense fallback={null}>
          <Cloud url={`/modelos/rhino/${file}`} swatch={swatch} span={span} />
        </Suspense>
        <OrbitControls enablePan={false} minDistance={1.1} maxDistance={6} target={[0, 0.08, 0]} />
      </Canvas>
      <p className="pointer-events-none absolute bottom-4 left-4 text-[9px] tracking-[0.18em] text-muted uppercase">
        {size} × {size} cm · {kind} · {DEPTH[kind]}
      </p>
    </div>
  );
}
