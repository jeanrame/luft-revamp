"use client";

import { Suspense, useLayoutEffect, useMemo } from "react";
import { OrbitControls, useTexture } from "@react-three/drei";
import { Canvas } from "@react-three/fiber";
import { BufferGeometry, Float32BufferAttribute, RepeatWrapping, SRGBColorSpace } from "three";

const LENGTH = 1.3;
const HEIGHT = 0.3;
const THICKNESS = 0.012;
const CABLE_TOP = 0.72;
const SIMPLE_HANGERS = [-0.48, -0.16, 0.16, 0.48];
const SHAPED_HANGERS = [-0.42, 0.42];
const WAVE_LIFT = 0.105;
const ZIGZAG_NOTCH = 0.09;

export type BaffleCut = "simple" | "wave" | "zigzag";

const CUT_LABEL: Record<BaffleCut, string> = {
  simple: "Simple",
  wave: "Wave",
  zigzag: "Zigzag",
};

function waveLift(u: number) {
  const keys: Array<[number, number]> = [
    [0, 0.4],
    [0.22, 0.1],
    [0.43, 1],
    [0.72, 0],
    [1, 0.4],
  ];
  let index = 0;
  while (index < keys.length - 2 && u > keys[index + 1][0]) index += 1;
  const [start, from] = keys[index];
  const [end, to] = keys[index + 1];
  const t = (u - start) / (end - start);
  const smooth = (1 - Math.cos(Math.PI * t)) / 2;
  return from + (to - from) * smooth;
}

const ZIGZAG_BOTTOM: Array<[number, number]> = [
  [0, 0],
  [0.08, 0],
  [0.19, 0.12],
  [0.36, 0.13],
  [0.46, 0.25],
  [0.65, 0.26],
  [0.75, 0.37],
  [0.89, 0.37],
  [1, 0.46],
];

function lerpKeys(keys: Array<[number, number]>, u: number) {
  let index = 0;
  while (index < keys.length - 2 && u > keys[index + 1][0]) index += 1;
  const [start, from] = keys[index];
  const [end, to] = keys[index + 1];
  const t = end === start ? 0 : (u - start) / (end - start);
  return from + (to - from) * t;
}

function zigzagSample(u: number) {
  const clamped = Math.min(1, Math.max(0, u));
  const thickness = 0.5 + 0.49 * clamped - lerpKeys(ZIGZAG_BOTTOM, clamped);
  const notch = Math.min(1, Math.max(0, (0.56 - thickness) / 0.09));
  return {
    top: HEIGHT / 2,
    bottom: -HEIGHT / 2 + ZIGZAG_NOTCH * notch,
  };
}

function buildProfile(sample: (u: number) => { top: number; bottom: number }) {
  const geometry = new BufferGeometry();
  const columns = 96;
  const half = THICKNESS / 2;
  const positions: number[] = [];
  const uvs: number[] = [];
  const indices: number[] = [];

  const add = (x: number, y: number, z: number) => {
    positions.push(x, y, z);
    uvs.push((x + LENGTH / 2) / LENGTH, (y + HEIGHT / 2) / HEIGHT);
    return positions.length / 3 - 1;
  };

  const point = (index: number) => {
    const u = index / columns;
    const y = sample(u);
    return {
      x: -LENGTH / 2 + LENGTH * u,
      top: y.top,
      bottom: y.bottom,
    };
  };

  const frontTop: number[] = [];
  const frontBottom: number[] = [];
  const backTop: number[] = [];
  const backBottom: number[] = [];
  for (let index = 0; index <= columns; index += 1) {
    const sample = point(index);
    frontTop.push(add(sample.x, sample.top, half));
    frontBottom.push(add(sample.x, sample.bottom, half));
    backTop.push(add(sample.x, sample.top, -half));
    backBottom.push(add(sample.x, sample.bottom, -half));
  }

  for (let index = 0; index < columns; index += 1) {
    indices.push(frontTop[index], frontBottom[index], frontBottom[index + 1], frontTop[index], frontBottom[index + 1], frontTop[index + 1]);
    indices.push(backTop[index], backTop[index + 1], backBottom[index + 1], backTop[index], backBottom[index + 1], backBottom[index]);
    indices.push(frontTop[index], frontTop[index + 1], backTop[index + 1], frontTop[index], backTop[index + 1], backTop[index]);
    indices.push(frontBottom[index], backBottom[index], backBottom[index + 1], frontBottom[index], backBottom[index + 1], frontBottom[index + 1]);
  }

  const last = columns;
  indices.push(frontTop[0], backTop[0], backBottom[0], frontTop[0], backBottom[0], frontBottom[0]);
  indices.push(frontTop[last], frontBottom[last], backBottom[last], frontTop[last], backBottom[last], backTop[last]);

  geometry.setAttribute("position", new Float32BufferAttribute(positions, 3));
  geometry.setAttribute("uv", new Float32BufferAttribute(uvs, 2));
  geometry.setIndex(indices);
  geometry.computeVertexNormals();
  return geometry;
}

function useFelt(swatch: string) {
  const texture = useTexture(swatch);
  useLayoutEffect(() => {
    texture.wrapS = RepeatWrapping;
    texture.wrapT = RepeatWrapping;
    texture.repeat.set(8, 2.4);
    texture.colorSpace = SRGBColorSpace;
    texture.anisotropy = 8;
    texture.needsUpdate = true;
  }, [texture]);
  return texture;
}

function FeltPanel({ swatch }: { swatch: string }) {
  const texture = useFelt(swatch);
  return (
    <mesh>
      <boxGeometry args={[LENGTH, HEIGHT, THICKNESS]} />
      <meshStandardMaterial map={texture} roughness={0.94} metalness={0} />
    </mesh>
  );
}

function ProfilePanel({ swatch, cut }: { swatch: string; cut: Exclude<BaffleCut, "simple"> }) {
  const texture = useFelt(swatch);
  const geometry = useMemo(
    () =>
      buildProfile(
        cut === "wave"
          ? (u) => ({ top: HEIGHT / 2, bottom: -HEIGHT / 2 + WAVE_LIFT * waveLift(u) })
          : zigzagSample,
      ),
    [cut],
  );

  return (
    <mesh geometry={geometry}>
      <meshStandardMaterial map={texture} roughness={0.94} metalness={0} flatShading={cut === "zigzag"} />
    </mesh>
  );
}

function PlainPanel() {
  return (
    <mesh>
      <boxGeometry args={[LENGTH, HEIGHT, THICKNESS]} />
      <meshStandardMaterial color="#cfc8c0" roughness={0.94} />
    </mesh>
  );
}

function Hardware({ hangers, topAt }: { hangers: number[]; topAt: (x: number) => number }) {
  const clip = 0.014;

  return (
    <group>
      {hangers.map((x) => {
        const top = topAt(x);
        const cableLength = CABLE_TOP - top - clip;
        return (
        <group key={x} position={[x, top, 0]}>
          <mesh position={[0, clip / 2, 0]}>
            <boxGeometry args={[0.01, clip, THICKNESS + 0.006]} />
            <meshStandardMaterial color="#c5c8cc" roughness={0.32} metalness={0.42} />
          </mesh>
          <mesh position={[0, clip + cableLength / 2, 0]}>
            <cylinderGeometry args={[0.0022, 0.0022, cableLength, 8]} />
            <meshBasicMaterial color="#c5c8cc" />
          </mesh>
        </group>
        );
      })}
    </group>
  );
}

export function BaffleSlimView({
  swatch,
  label,
  cut = "simple",
}: {
  swatch: string;
  label: string;
  cut?: BaffleCut;
}) {
  const hangers = cut === "simple" ? SIMPLE_HANGERS : SHAPED_HANGERS;

  return (
    <div className="absolute inset-0" role="img" aria-label={`Baffle Slim ${CUT_LABEL[cut]} en ${label}. Modelo 3D, arrastra para girar.`}>
      <Canvas camera={{ position: [1.85, 0.32, 1.7], fov: 32 }} dpr={[1, 1.75]} gl={{ antialias: true }}>
        <color attach="background" args={["#ede9e3"]} />
        <ambientLight intensity={0.9} />
        <directionalLight position={[2.4, 3.2, 2.2]} intensity={1.45} />
        <directionalLight position={[-2.2, 1.2, -1.4]} intensity={0.35} />
        <group position={[0, -0.08, 0]}>
          <Suspense fallback={<PlainPanel />}>
            {cut === "simple" ? <FeltPanel swatch={swatch} /> : <ProfilePanel swatch={swatch} cut={cut} />}
          </Suspense>
          <Hardware hangers={hangers} topAt={() => HEIGHT / 2} />
        </group>
        <OrbitControls
          enablePan={false}
          minPolarAngle={Math.PI / 3.2}
          maxPolarAngle={Math.PI / 1.75}
          minDistance={1.8}
          maxDistance={4.2}
          target={[0, -0.08, 0]}
        />
      </Canvas>
      <p className="pointer-events-none absolute bottom-4 left-4 text-[9px] tracking-[0.18em] text-muted uppercase">
        1.30 m · peralte 30 cm · 12 mm · NRC{"\u00a0"}0.55
      </p>
    </div>
  );
}
