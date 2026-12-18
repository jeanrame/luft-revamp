import { mkdirSync, writeFileSync } from "node:fs";
import { BoxGeometry, BufferGeometry, CylinderGeometry, Float32BufferAttribute } from "three";

const LENGTH = 1.3;
const HEIGHT = 0.3;
const THICKNESS = 0.012;
const CABLE_TOP = 0.72;
const WAVE_LIFT = 0.105;
const ZIGZAG_NOTCH = 0.09;
const MM = 1000;

const SIMPLE_HANGERS = [-0.48, -0.16, 0.16, 0.48];
const SHAPED_HANGERS = [-0.42, 0.42];

function waveLift(u) {
  const keys = [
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

const ZIGZAG_BOTTOM = [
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

function lerpKeys(keys, u) {
  let index = 0;
  while (index < keys.length - 2 && u > keys[index + 1][0]) index += 1;
  const [start, from] = keys[index];
  const [end, to] = keys[index + 1];
  const t = end === start ? 0 : (u - start) / (end - start);
  return from + (to - from) * t;
}

function zigzagSample(u) {
  const clamped = Math.min(1, Math.max(0, u));
  const thickness = 0.5 + 0.49 * clamped - lerpKeys(ZIGZAG_BOTTOM, clamped);
  const notch = Math.min(1, Math.max(0, (0.56 - thickness) / 0.09));
  return { top: HEIGHT / 2, bottom: -HEIGHT / 2 + ZIGZAG_NOTCH * notch };
}

function buildProfile(sample) {
  const geometry = new BufferGeometry();
  const columns = 96;
  const half = THICKNESS / 2;
  const positions = [];
  const indices = [];
  const add = (x, y, z) => {
    positions.push(x, y, z);
    return positions.length / 3 - 1;
  };
  const point = (index) => {
    const u = index / columns;
    const y = sample(u);
    return { x: -LENGTH / 2 + LENGTH * u, top: y.top, bottom: y.bottom };
  };
  const frontTop = [];
  const frontBottom = [];
  const backTop = [];
  const backBottom = [];
  for (let index = 0; index <= columns; index += 1) {
    const samplePoint = point(index);
    frontTop.push(add(samplePoint.x, samplePoint.top, half));
    frontBottom.push(add(samplePoint.x, samplePoint.bottom, half));
    backTop.push(add(samplePoint.x, samplePoint.top, -half));
    backBottom.push(add(samplePoint.x, samplePoint.bottom, -half));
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
  geometry.setIndex(indices);
  return geometry;
}

function hardware(hangers) {
  const clip = 0.014;
  const top = HEIGHT / 2;
  const cableLength = CABLE_TOP - top - clip;
  return hangers.flatMap((x, index) => {
    const shackle = new BoxGeometry(0.01, clip, THICKNESS + 0.006);
    shackle.translate(x, top + clip / 2, 0);
    const cable = new CylinderGeometry(0.0015, 0.0015, cableLength, 8);
    cable.translate(x, top + clip + cableLength / 2, 0);
    return [
      [`grillete-${index + 1}`, shackle],
      [`cable-${index + 1}`, cable],
    ];
  });
}

function rhinoVertex(x, y, z) {
  return [x * MM, z * MM, y * MM];
}

function writeObj(file, title, meshes) {
  const lines = [
    `# ${title}`,
    "# Unidades: milimetros",
    "# Rhino: Z hacia arriba. Largo en X, espesor en Y, altura en Z.",
    "# Origen en el centro del panel.",
  ];
  let offset = 0;
  for (const [name, geometry] of meshes) {
    lines.push(`o ${name}`);
    const position = geometry.attributes.position;
    const index = geometry.index;
    for (let i = 0; i < position.count; i += 1) {
      const [x, y, z] = rhinoVertex(position.getX(i), position.getY(i), position.getZ(i));
      lines.push(`v ${x.toFixed(3)} ${y.toFixed(3)} ${z.toFixed(3)}`);
    }
    const face = (a, b, c) => `f ${a + 1 + offset} ${b + 1 + offset} ${c + 1 + offset}`;
    if (index) {
      for (let i = 0; i < index.count; i += 3) {
        lines.push(face(index.getX(i), index.getX(i + 1), index.getX(i + 2)));
      }
    } else {
      for (let i = 0; i < position.count; i += 3) lines.push(face(i, i + 1, i + 2));
    }
    offset += position.count;
  }
  writeFileSync(file, `${lines.join("\n")}\n`);
}

const out = "modelos/rhino";
mkdirSync(out, { recursive: true });

const simple = new BoxGeometry(LENGTH, HEIGHT, THICKNESS);
const wave = buildProfile((u) => ({ top: HEIGHT / 2, bottom: -HEIGHT / 2 + WAVE_LIFT * waveLift(u) }));
const zigzag = buildProfile(zigzagSample);

writeObj(`${out}/baffle-slim-simple.obj`, "Baffle Slim simple. 1300 x 12 x 300 mm.", [
  ["panel", simple],
  ...hardware(SIMPLE_HANGERS),
]);
writeObj(`${out}/baffle-slim-wave.obj`, "Baffle Slim wave. Largo 1300 mm, espesor 12 mm, peralte maximo 300 mm.", [
  ["panel", wave],
  ...hardware(SHAPED_HANGERS),
]);
writeObj(`${out}/baffle-slim-zigzag.obj`, "Baffle Slim zigzag. Largo 1300 mm, espesor 12 mm, peralte maximo 300 mm.", [
  ["panel", zigzag],
  ...hardware(SHAPED_HANGERS),
]);

console.log("wrote", out);
