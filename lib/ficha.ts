export type FichaDoc = {
  format: string;
  family: string;
  description: string;
  details?: string;
  dimensions: string[];
  specs: string[];
  install: string[];
  designs?: string[];
  note?: string;
};

export type FichaQuery = {
  cut?: string;
  suspension?: string;
  density?: string;
  kind?: string;
};

export const FICHA_BENEFITS = ["no tóxico", "sin olor", "resistente al agua", "fácil de limpiar", "aislante térmico"];
export const FICHA_NRC = "0.55-0.60";

const MISSING = "Este modelo no aparece en el cotizador ni en la ficha de muestra.";
const SUPPLY_UNIT = "Suministro por unidad. Fabricado con tablero de fibra de PET.";
const SUPPLY_PANEL = "Suministro por 120 x 240 cm o m². Fabricado con tablero de fibra de PET.";
const BAFFLE_SIZES = ["20 x 120 cm", "30 x 120 cm", "20 x 240 cm", "30 x 240 cm"];

export function thicknessFor(label: string) {
  return label.trim().toLowerCase() === "brick" ? "9 mm" : "12 mm";
}

function missing(format: string, family: string): FichaDoc {
  return {
    format,
    family,
    description: MISSING,
    dimensions: [],
    specs: [],
    install: [],
  };
}

const fichas: Record<string, FichaDoc> = {
  "baffle-slim": {
    format: "slim",
    family: "baffle.",
    description:
      "Arreglo de piezas suspendidas en posición horizontal, paralelas al techo, para tratamiento acústico en techo. Formato plana lineal. Densidad y espaciado a definir por el cliente.",
    details: `${SUPPLY_UNIT} Instalación por medio de suspensión a losa.`,
    dimensions: BAFFLE_SIZES,
    specs: ["Formato: plana lineal."],
    install: ["Suspensión a losa"],
  },
  "baffle-rack": {
    format: "rack",
    family: "baffle.",
    description:
      "Arreglo de piezas suspendidas en posición horizontal, paralelas al techo, para tratamiento acústico en techo. Instalación por medio de rack a losa. Densidad y espaciado a definir por el cliente.",
    details: "Suministro por unidad. El cotizador incluye rack para baffle slim lineal, slim ondulado, caja lineal y plegado lineal.",
    dimensions: [
      "Slim y ondulado: 20 x 120 cm, 30 x 120 cm, 20 x 240 cm, 30 x 240 cm",
      "Caja: 20 x 120 x 5 cm, 30 x 120 x 5 cm, 20 x 240 x 5 cm, 30 x 240 x 5 cm",
      "Plegado: 20 x 120 x 2.4 cm, 30 x 120 x 2.4 cm, 20 x 240 x 2.4 cm, 30 x 240 x 2.4 cm",
    ],
    specs: ["Instalación: rack a losa."],
    install: ["Rack a losa"],
  },
  "baffle-wave": {
    format: "wave",
    family: "baffle.",
    description:
      "Arreglo de piezas suspendidas en posición horizontal, paralelas al techo, para tratamiento acústico en techo. Formato plana ondulado. Densidad y espaciado a definir por el cliente.",
    details: `${SUPPLY_UNIT} Instalación por medio de suspensión a losa o de rack a losa.`,
    dimensions: BAFFLE_SIZES,
    specs: ["Formato: plana ondulado."],
    install: ["Suspensión a losa", "Rack a losa"],
  },
  "moducloud-circle": {
    format: "circle",
    family: "moducloud.",
    description:
      "Módulo circular para tratamiento acústico en techo, instalado paralelo a losa con suspensión. Disponible plano o con peralte de 6 cm.",
    details: SUPPLY_UNIT,
    dimensions: [
      "Slim: 60 x 60 cm, 80 x 80 cm, 100 x 100 cm, 120 x 120 cm",
      "Box: 60 x 60 x 6 cm, 80 x 80 x 6 cm, 100 x 100 x 6 cm, 120 x 120 x 6 cm",
    ],
    specs: ["Slim: módulo plano.", "Box: peralte 6 cm."],
    install: ["Suspensión a losa"],
  },
  "moducloud-rectangle": missing("rectangle", "moducloud."),
  "moducloud-triangle": missing("triangle", "moducloud."),
  "moducloud-pill": missing("pill", "moducloud."),
  "moducloud-hexa": missing("hexa", "moducloud."),
  "macrocell-grid": {
    format: "grid",
    family: "macrocell.",
    description:
      "Sistema acústico reticular cuadrado para tratamiento acústico en techo. Instalación por medio de suspensión a losa.",
    details: "Suministro por módulo o por m². Fabricado con tablero de fibra de PET.",
    dimensions: [
      "Aperturas: 10 x 10, 20 x 20, 30 x 30, 60 x 60",
      "120 x 120 x 10h cm",
      "120 x 120 x 20h cm",
      "120 x 120 x 30h cm",
      "240 x 240 x 10h cm",
      "240 x 240 x 20h cm",
      "240 x 240 x 30h cm",
      "m²",
    ],
    specs: ["Peralte: 10 cm, 20 cm, 30 cm."],
    install: ["Suspensión a losa"],
  },
  "macrocell-tri": {
    format: "tri",
    family: "macrocell.",
    description:
      "Sistema acústico reticular triangular con apertura de tamaño estándar para tratamiento acústico en techo. Instalación por medio de suspensión a losa.",
    details: "Suministro por m². Fabricado con tablero de fibra de PET.",
    dimensions: ["m²"],
    specs: ["Apertura: tamaño estándar."],
    install: ["Suspensión a losa"],
  },
  "modugrid-circle": missing("circle", "modugrid."),
  "wall-panel": {
    format: "panel",
    family: "wall.",
    description:
      "Panel acústico ranurado para revestimiento de muros y tratamiento acústico espacial, instalado con adhesivo.",
    details: SUPPLY_PANEL,
    dimensions: ["120 x 240 cm", "m²"],
    specs: ["Soft density: V-Notch 1%-15%.", "Medium density: V-Notch 15%-40%.", "High density: V-Notch 40%-60%."],
    designs: [
      "Soft: rom, stripes v, stripes h, curves, deco, personalizado",
      "Medium: lines vv, lines v, stripes dn, wave v, wave h, hexa, tile h, tile v, diagonal, diagonal d, personalizado",
      "High: square, circles, 45.0, zig zag square, lines square, personalizado",
    ],
    install: ["Adhesivo a muro"],
  },
  "wall-soft-density": {
    format: "soft",
    family: "wall.",
    description:
      "Panel acústico ranurado de baja densidad (V-Notch 1%-15%) para revestimiento de muros y tratamiento acústico espacial, instalado con adhesivo.",
    details: SUPPLY_PANEL,
    dimensions: ["120 x 240 cm", "m²"],
    specs: ["V-Notch 1%-15%."],
    designs: ["rom", "stripes v", "stripes h", "curves", "deco", "personalizado"],
    install: ["Adhesivo a muro"],
  },
  "wall-medium-density": {
    format: "medium",
    family: "wall.",
    description:
      "Panel acústico ranurado de densidad media (V-Notch 15%-40%) para revestimiento de muros y tratamiento acústico espacial, instalado con adhesivo.",
    details: SUPPLY_PANEL,
    dimensions: ["120 x 240 cm", "m²"],
    specs: ["V-Notch 15%-40%."],
    designs: ["lines vv", "lines v", "stripes dn", "wave v", "wave h", "hexa", "tile h", "tile v", "diagonal", "diagonal d", "personalizado"],
    install: ["Adhesivo a muro"],
  },
  "wall-high-density": {
    format: "high",
    family: "wall.",
    description:
      "Panel acústico ranurado de alta densidad (V-Notch 40%-60%) para revestimiento de muros y tratamiento acústico espacial, instalado con adhesivo.",
    details: SUPPLY_PANEL,
    dimensions: ["120 x 240 cm", "m²"],
    specs: ["V-Notch 40%-60%."],
    designs: ["square", "circles", "45.0", "zig zag square", "lines square", "personalizado"],
    install: ["Adhesivo a muro"],
  },
  "wall-acustile": {
    format: "acustile",
    family: "wall.",
    description:
      "Arreglo de piezas geométricas para recubrimiento de muro y tratamiento acústico. Formato cuadrado con corte de cantos biselados a 45° o rectos, instalación por medio de adhesión a muro.",
    details: SUPPLY_UNIT,
    dimensions: ["20 x 20 cm", "40 x 40 cm", "60 x 60 cm"],
    specs: ["Cantos: biselados a 45° o rectos."],
    install: ["Adhesión a muro"],
  },
  "wall-3d": {
    format: "3d",
    family: "wall.",
    description:
      "Revestimiento acústico tridimensional para muro, modelo personalizado, instalado con adhesivo. El relieve ocupa 20%, 50% o 100% de la superficie plana.",
    details: SUPPLY_PANEL,
    dimensions: ["120 x 240 cm", "m²"],
    specs: ["Relieve: 20%, 50%, 100%."],
    install: ["Adhesivo a muro"],
  },
  "table-screens": {
    format: "screen",
    family: "screen.",
    description: "Divisor para privacidad y tratamiento acústico en estaciones de trabajo.",
    details: SUPPLY_UNIT,
    dimensions: ["50 x 30 cm", "50 x 45 cm", "100 x 30 cm", "100 x 45 cm", "210 x 60 cm"],
    specs: [
      "Flexible ranurado, herraje móvil: 50 x 30, 50 x 45, 100 x 30, 100 x 45 cm.",
      "Fijo plano, u kerf, u box o u notch, con abrazadera o embedded: incluye también 210 x 60 cm.",
    ],
    install: ["Herraje móvil", "Abrazadera", "Embedded"],
  },
};

export function fichaFor(id: string) {
  return fichas[id] ?? null;
}

export function fallbackFicha(name: string): FichaDoc {
  return missing(name.toLowerCase(), "luft.");
}

export function resolveFicha(id: string, query: FichaQuery = {}): FichaDoc | null {
  const base = fichas[id];
  if (!base) return null;

  if (id === "baffle-slim") {
    const cut = query.cut === "wave" || query.cut === "zigzag" ? query.cut : "simple";
    const rack = query.suspension === "rack";
    const install = rack ? "Rack a losa" : "Suspensión a losa";
    if (cut === "zigzag") {
      return {
        ...base,
        format: rack ? "rack zigzag" : "zigzag",
        description:
          "El corte zigzag está disponible en la página del producto. El cotizador lista baffle slim en formato plana lineal y plana ondulado.",
        details: `Instalación por medio de ${install.toLowerCase()}.`,
        specs: ["Formatos del cotizador: plana lineal y plana ondulado."],
        install: [install],
        note: "El corte zigzag no aparece en el cotizador.",
      };
    }
    const wave = cut === "wave";
    return {
      ...base,
      format: wave ? (rack ? "rack wave" : "wave") : rack ? "rack slim" : "slim",
      description: `Arreglo de piezas suspendidas en posición horizontal, paralelas al techo, para tratamiento acústico en techo. Formato ${wave ? "plana ondulado" : "plana lineal"}. Densidad y espaciado a definir por el cliente.`,
      details: `${SUPPLY_UNIT} Instalación por medio de ${install.toLowerCase()}.`,
      specs: [`Formato: ${wave ? "plana ondulado" : "plana lineal"}.`],
      install: [install],
    };
  }

  if (id === "moducloud-circle" && (query.kind === "SL" || query.kind === "BO")) {
    const box = query.kind === "BO";
    return {
      ...base,
      format: box ? "circle box" : "circle slim",
      description: box
        ? "Módulo circular con peralte de 6 cm, para tratamiento acústico en techo, instalado paralelo a losa con suspensión."
        : "Módulo circular plano, para tratamiento acústico en techo, instalado paralelo a losa con suspensión.",
      dimensions: box
        ? ["60 x 60 x 6 cm", "80 x 80 x 6 cm", "100 x 100 x 6 cm", "120 x 120 x 6 cm"]
        : ["60 x 60 cm", "80 x 80 cm", "100 x 100 cm", "120 x 120 cm"],
      specs: box ? ["Box: peralte 6 cm."] : ["Slim: módulo plano."],
    };
  }

  if (id === "wall-panel" && (query.density === "soft" || query.density === "medium" || query.density === "high")) {
    const densityId = query.density === "soft" ? "wall-soft-density" : query.density === "medium" ? "wall-medium-density" : "wall-high-density";
    return fichas[densityId];
  }

  return base;
}
