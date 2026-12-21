/* Generated from the Luft V3 prototype. */
export type Spec = { label: string; value: string };

export const colorCategories = [
  { id: "essential", label: "Essential" },
  { id: "signature", label: "Signature" },
  { id: "print", label: "Print" },
] as const;

export type ColorCategory = (typeof colorCategories)[number]["id"];

export type Swatch = { label: string; swatch: string; category: ColorCategory; custom?: boolean };

export function isColorCategory(value: string): value is ColorCategory {
  return colorCategories.some((item) => item.id === value);
}

export function colorCategoryLabel(category: ColorCategory) {
  return colorCategories.find((item) => item.id === category)?.label ?? "Essential";
}

export type Product = {
  id: string;
  name: string;
  desc: string;
  imgSrc: string;
  coverImg: string;
  category: "ceiling" | "wall" | "other";
  categoryLabel: string;
  productType?: string;
  details: string;
  benefits?: string[];
  installSystem?: string[];
  dimensions?: string[];
  peralte?: string;
  designs?: string[];
  certifications?: string[];
  specsTable?: Spec[];
  colorRenders?: Record<string, string>;
  highlights?: Spec[];
  downloads?: { id: "sheet" | "cad" | "guide"; label: string; sub: string }[];
  show?: ProductSections;
  /** Colores del catálogo que este producto no ofrece. Si falta, ofrece todos. */
  disabledColors?: string[];
};

export type ProductSections = {
  highlights: boolean;
  colors: boolean;
  description: boolean;
  benefits: boolean;
  specs: boolean;
  designs: boolean;
  certifications: boolean;
  downloads: boolean;
  downloadSheet: boolean;
  downloadCad: boolean;
  downloadGuide: boolean;
  related: boolean;
};

export type Family = {
  id: string;
  name: string;
  category: "ceiling" | "wall";
  coverImg: string;
  desc: string;
  productIds: string[];
};

export type Project = {
  id: string;
  name: string;
  location: string;
  diseno: string;
  constructora?: string;
  panelAcustico: string;
  soluciones: string;
  tags: string[];
  imgSrc: string;
  wide: boolean;
  descripcion: string;
};

export const ceilingProducts: Product[] = [
  {
    "id": "baffle-slim",
    "name": "Baffle Slim",
    "desc": "Baffle acústico tipo banderín de fibra de poliéster, suspendido mediante cable de acero y grillete directo a panel.",
    "imgSrc": "/media/Baffle_Slim.08d1de13.png",
    "coverImg": "/media/Baffle_Slim.08d1de13.png",
    "category": "ceiling",
    "categoryLabel": "Baffles acústicos",
    "productType": "Baffle tipo banderín sencillo",
    "details": "Baffles de fibra de poliéster tipo banderín sencillo de 12 mm de espesor. Largo de 120 cm, peralte de 30 cm o dimensiones personalizadas según proyecto. Colganteo mediante cable de acero y grillete directo a panel.",
    "benefits": [
      "No tóxico",
      "Sin olor",
      "Resistente al agua",
      "Fácil de limpiar",
      "Aislante térmico"
    ],
    "installSystem": [
      "Cable tensor de 1.5 m de largo para anclaje directo a losa",
      "Grillete de acero directo a panel",
      "Panel de 12 mm de espesor",
      "Colganteo mediante cable de acero",
      "Medidas personalizadas según proyecto",
      "Largo máximo 2.40 m por pieza"
    ],
    "dimensions": [
      "Largo: 0.80 m / 1.00 m / 1.20 m / 1.40 m",
      "Largo: 1.60 m / 1.80 m / 2.00 m / 2.40 m",
      "Peralte: 20 / 30 / 40 / 60 cm"
    ],
    "peralte": "Espesor: 12 mm / 24 mm",
    "certifications": [
      "NRC 0.55 – 0.60",
      "SCS Recycled Content Standard V7-0",
      "Fire Test EN13501-1 — Class B, s1, d0",
      "Surface Burning ASTM E84-16 — Class A",
      "Sound absorption ISO 354:2003 — Class B",
      "OEKO TEX Standard 100 — Class IV"
    ],
    "specsTable": [
      {
        "label": "NRC",
        "value": "0.55 – 0.60"
      },
      {
        "label": "Largos",
        "value": "0.80 – 2.40 m (8 opciones)"
      },
      {
        "label": "Peralte",
        "value": "20 / 30 / 40 / 60 cm"
      },
      {
        "label": "Espesor",
        "value": "12 mm / 24 mm (dos placas)"
      },
      {
        "label": "Suspensión",
        "value": "Cable acero + grillete directo a panel"
      },
      {
        "label": "Material",
        "value": "Fibra de poliéster"
      }
    ],
    "colorRenders": {
      "Aqua": "/media/BaffleFlag_Aqua.302acf60.png",
      "Ash": "/media/BaffleFlag_Ash.1b1e87e9.png",
      "Blue Powder": "/media/BaffleFlag_Blue_Powder.841e357b.png",
      "Blueberry": "/media/BaffleFlag_Blueberry.2a3b2fbc.png",
      "Cammel": "/media/BaffleFlag_Cammel.e929fe21.png",
      "Charcoal": "/media/BaffleFlag_Charcoal.39e461e2.png",
      "Cherry": "/media/BaffleFlag_Cherry.0568e18c.png",
      "Cyan": "/media/BaffleFlag_Cyan.14c168da.png",
      "Dark Grey": "/media/BaffleFlag_Dark_Grey.a6bdcff7.png",
      "Deep Teal": "/media/BaffleFlag_deep_teal.2b9d9273.png",
      "Denim Blue": "/media/BaffleFlag_Denim_Blue.5a5ff2e5.png",
      "Emerald": "/media/BaffleFlag_Emerald.33711709.png",
      "Jet Black": "/media/BaffleFlag_Jet_Black.b9a6a943.png",
      "Lemon": "/media/BaffleFlag_Lemon.a2149197.png",
      "Light Blue": "/media/BaffleFlag_Light_Blue.6ea3f019.png",
      "Marble": "/media/BaffleFlag_Marble.5577e1d2.png",
      "Storm": "/media/BaffleFlag_Storm.667bca03.png",
      "Tangerine": "/media/BaffleFlag_Tangerine.1a0e015b.png",
      "Taupe": "/media/BaffleFlag_Taupe.b7ce81d5.png",
      "Valentine": "/media/BaffleFlag_Valentine.09f40295.png"
    }
  },
  {
    "id": "baffle-box",
    "name": "Baffle Box",
    "desc": "Baffle acústico hueco de fibra de poliéster con divisiones internas, suspendido mediante grillete y cable de acero directo a losa.",
    "imgSrc": "/media/Baffle_Box.e8de516e.png",
    "coverImg": "/media/Baffle_Box.e8de516e.png",
    "category": "ceiling",
    "categoryLabel": "Baffles acústicos",
    "productType": "Baffle acústico hueco",
    "details": "Baffle hueco compuesto de 4 paredes y base de fibra de poliéster con divisiones internas. Suspensión con grillete y cable de acero directo a losa. El NRC dependerá de las dimensiones de cada baffle.",
    "benefits": [
      "No tóxico",
      "Sin olor",
      "Resistente al agua",
      "Fácil de limpiar",
      "Aislante térmico"
    ],
    "installSystem": [
      "Cable tensor de 1.5 m de largo para anclaje directo a losa",
      "Grillete directo a división interna hecha de panel",
      "Suspensión con grillete",
      "Cable de acero directo a losa"
    ],
    "dimensions": [
      "Largo: 0.80 m / 1.00 m / 1.20 m / 1.40 m",
      "Largo: 1.60 m / 1.80 m / 2.00 m",
      "Peralte: 10 / 20 / 30 / 40 / 50 / 60 cm"
    ],
    "peralte": "Espesor: 5 cm / 10 cm / 15 cm",
    "certifications": [
      "NRC 0.55 – 0.60",
      "SCS Recycled Content Standard V7-0",
      "Fire Test EN13501-1 — Class B, s1, d0",
      "Surface Burning ASTM E84-16 — Class A",
      "Sound absorption ISO 354:2003 — Class B",
      "OEKO TEX Standard 100 — Class IV"
    ],
    "specsTable": [
      {
        "label": "NRC",
        "value": "0.55 – 0.60 (variable según dimensiones)"
      },
      {
        "label": "Largos",
        "value": "0.80 – 2.00 m (7 opciones)"
      },
      {
        "label": "Peralte",
        "value": "10 / 20 / 30 / 40 / 50 / 60 cm"
      },
      {
        "label": "Espesor",
        "value": "5 cm / 10 cm / 15 cm"
      },
      {
        "label": "Construcción",
        "value": "4 paredes + base + divisiones internas"
      },
      {
        "label": "Suspensión",
        "value": "Grillete a división interna + cable acero"
      },
      {
        "label": "Material",
        "value": "Fibra de poliéster"
      }
    ]
  },
  {
    "id": "baffle-rack",
    "name": "Baffle Rack",
    "desc": "Sistema de baffles acústicos tipo banderín, suspendidos en parrilla de perfilería de aluminio tipo T.",
    "imgSrc": "/media/Baffle_rack.a8a4c853.png",
    "coverImg": "/media/Baffle_rack-1.a8a4c853.png",
    "category": "ceiling",
    "categoryLabel": "Baffles acústicos",
    "productType": "Sistema de baffles suspendidos en rack",
    "details": "Baffles de fibra de poliéster tipo banderín suspendidos en parrilla de perfilería de aluminio tipo T principal y secundaria. Colganteado con grilletes a suspensión T sujeta a cable de acero directo a losa. El NRC dependerá de las dimensiones de cada baffle.",
    "benefits": [
      "No tóxico",
      "Sin olor",
      "Resistente al agua",
      "Fácil de limpiar",
      "Aislante térmico"
    ],
    "installSystem": [
      "Grillete a suspensión T principal",
      "Cable tensor de 1.5 m de largo para anclaje directo a losa",
      "Suspensión T principal",
      "Suspensión T secundaria",
      "Parrilla de perfilería de aluminio tipo T",
      "Cable de acero directo a losa"
    ],
    "dimensions": [
      "Largo: 0.80 m / 1.00 m / 1.20 m / 1.40 m",
      "Largo: 1.60 m / 1.80 m / 2.00 m",
      "Peralte: 10 / 20 / 30 / 40 / 50 / 60 cm"
    ],
    "peralte": "Espesor: 12 mm / 24 mm",
    "certifications": [
      "NRC 0.45",
      "SCS Recycled Content Standard V7-0",
      "Fire Test EN13501-1 — Class B, s1, d0",
      "Surface Burning ASTM E84-16 — Class A",
      "Sound absorption ISO 354:2003 — Class B",
      "OEKO TEX Standard 100 — Class IV"
    ],
    "specsTable": [
      {
        "label": "NRC",
        "value": "0.45 (variable según dimensiones)"
      },
      {
        "label": "Largos",
        "value": "0.80 – 2.00 m (7 opciones)"
      },
      {
        "label": "Peralte",
        "value": "10 / 20 / 30 / 40 / 50 / 60 cm"
      },
      {
        "label": "Espesor",
        "value": "12 mm / 24 mm (dos placas)"
      },
      {
        "label": "Suspensión",
        "value": "Parrilla aluminio T + grillete + cable acero"
      },
      {
        "label": "Material",
        "value": "Fibra de poliéster"
      }
    ]
  },
  {
    "id": "baffle-wave",
    "name": "Baffle Wave",
    "desc": "Sistema acústico para plafones compuesto por baffles de fibra de poliéster en parrilla de suspensión de acero.",
    "imgSrc": "/media/Baffle_Wave-1.b8c62003.png",
    "coverImg": "/media/Baffle_Wave-2.b8c62003.png",
    "category": "ceiling",
    "categoryLabel": "Baffles acústicos",
    "productType": "Sistema de baffles acústicos en parrilla",
    "details": "Sistema acústico para plafones a base de baffles de fibra de poliéster de 12 mm de espesor. Largos variables, máximo 120 cm, peralte de 30 cm y separación entre baffles de 10 cm en parrilla de suspensión de acero. Incluye colganteo y perfilería de tipo T principal reforzada con T secundaria.",
    "benefits": [
      "No tóxico",
      "Sin olor",
      "Resistente al agua",
      "Fácil de limpiar",
      "Aislante térmico"
    ],
    "installSystem": [
      "Suspensión T secundaria",
      "Cable tensor de 1.5 m de largo para anclaje directo a losa",
      "Grillete a suspensión T principal",
      "Panel de 12 mm",
      "Suspensión T principal",
      "Perfilería tipo T principal reforzada con T secundaria",
      "Parrilla de suspensión de acero"
    ],
    "dimensions": [
      "Largo máximo: 120 cm",
      "Peralte: 30 cm",
      "Separación entre baffles: 10 cm"
    ],
    "peralte": "Espesor: 12 mm / 24 mm",
    "certifications": [
      "SCS Recycled Content Standard V7-0",
      "Fire Test EN13501-1 — Class B, s1, d0",
      "Surface Burning ASTM E84-16 — Class A",
      "Sound absorption ISO 354:2003 — Class B",
      "OEKO TEX Standard 100 — Class IV"
    ],
    "specsTable": [
      {
        "label": "Largo máximo",
        "value": "120 cm"
      },
      {
        "label": "Peralte",
        "value": "30 cm"
      },
      {
        "label": "Espesor",
        "value": "12 mm / 24 mm (dos placas)"
      },
      {
        "label": "Separación baffles",
        "value": "10 cm"
      },
      {
        "label": "Suspensión",
        "value": "Parrilla acero + T principal + T secundaria"
      },
      {
        "label": "Material",
        "value": "Fibra de poliéster"
      }
    ]
  },
  {
    "id": "moducloud-circle",
    "name": "Moducloud Circle",
    "desc": "Nube acústica circular suspendida de diseño minimalista. Su forma orgánica convierte el elemento acústico en focal de diseño.",
    "imgSrc": "/media/Moducloud.b90cc918.png",
    "coverImg": "/media/Moducloud.b90cc918.png",
    "category": "ceiling",
    "categoryLabel": "Nubes acústicas",
    "productType": "Nube acústica circular suspendida",
    "details": "Nube para tratamiento acústico de geometría circular. Fabricada en fibra de poliéster con sistema de colganteo directo a losa. Su forma orgánica y acabado uniforme la convierten en el elemento focal perfecto para espacios de diseño contemporáneo.",
    "benefits": [
      "No tóxico",
      "Sin olor",
      "Resistente al agua",
      "Fácil de limpiar",
      "Aislante térmico"
    ],
    "certifications": [
      "SCS Recycled Content Standard V7-0",
      "Fire Test EN13501-1 — Class B, s1, d0",
      "Surface Burning ASTM E84-16 — Class A",
      "Sound absorption ISO 354:2003 — Class B",
      "OEKO TEX Standard 100 — Class IV"
    ]
  },
  {
    "id": "moducloud-square",
    "name": "Moducloud Square",
    "desc": "Nube acústica cuadrada de fibra de poliéster, diseñada para tratamiento acústico en plafones mediante sistema de suspensión directa a losa.",
    "imgSrc": "/media/Moducloud_square.e07156e9.png",
    "coverImg": "/media/Moducloud_square.e07156e9.png",
    "category": "ceiling",
    "categoryLabel": "Nubes acústicas",
    "productType": "Nube acústica cuadrada suspendida",
    "details": "Nubes para tratamiento acústico. Tablero y peralte ranurado de forma cuadrada hechos de fibra de poliéster con sistema de colganteo mediante pads de soporte de fibra de poliéster, suspensión T, grillete y cable de acero en 4 puntos directo a losa.",
    "benefits": [
      "No tóxico",
      "Sin olor",
      "Resistente al agua",
      "Fácil de limpiar",
      "Aislante térmico"
    ],
    "installSystem": [
      "Grillete de soporte a suspensión T",
      "Suspensión principal",
      "Cable de acero en 4 puntos directo a losa",
      "Pads de soporte de fibra de poliéster"
    ],
    "dimensions": [
      "0.60 m × 0.60 m",
      "0.80 m × 0.80 m",
      "0.90 m × 0.90 m",
      "1.00 m × 1.00 m",
      "1.20 m × 1.20 m"
    ],
    "peralte": "BO: 6 cm · SL: plano, 12 mm",
    "certifications": [
      "SCS Recycled Content Standard V7-0",
      "Fire Test EN13501-1 — Class B, s1, d0",
      "Surface Burning ASTM E84-16 — Class A",
      "Sound absorption ISO 354:2003 — Class B",
      "OEKO TEX Standard 100 — Class IV"
    ]
  },
  {
    "id": "moducloud-rectangle",
    "name": "Moducloud Rectangle",
    "desc": "Nube acústica rectangular de fibra de poliéster, ideal para espacios de planta alargada y tratamiento acústico lineal.",
    "imgSrc": "/media/Moducloud_Rectangle.c7c0979c.png",
    "coverImg": "/media/Moducloud_Rectangle.c7c0979c.png",
    "category": "ceiling",
    "categoryLabel": "Nubes acústicas",
    "productType": "Nube acústica rectangular suspendida",
    "details": "Nube para tratamiento acústico de geometría rectangular. Fabricada en fibra de poliéster con sistema de colganteo mediante cable de acero en 4 puntos directo a losa. Disponible en dimensiones personalizadas según proyecto.",
    "benefits": [
      "No tóxico",
      "Sin olor",
      "Resistente al agua",
      "Fácil de limpiar",
      "Aislante térmico"
    ],
    "certifications": [
      "SCS Recycled Content Standard V7-0",
      "Fire Test EN13501-1 — Class B, s1, d0",
      "Surface Burning ASTM E84-16 — Class A",
      "Sound absorption ISO 354:2003 — Class B",
      "OEKO TEX Standard 100 — Class IV"
    ]
  },
  {
    "id": "moducloud-triangle",
    "name": "Moducloud Triangle",
    "desc": "Nube acústica triangular de fibra de poliéster, para composiciones modulares dinámicas y geometrías angulares.",
    "imgSrc": "/media/Moducloud_Tri.cbe4bd17.png",
    "coverImg": "/media/Moducloud_Tri.cbe4bd17.png",
    "category": "ceiling",
    "categoryLabel": "Nubes acústicas",
    "productType": "Nube acústica triangular suspendida",
    "details": "Nube para tratamiento acústico de geometría triangular. Fabricada en fibra de poliéster con sistema de colganteo directo a losa. Perfecta para composiciones modulares que crean dinamismo visual en el plafón.",
    "benefits": [
      "No tóxico",
      "Sin olor",
      "Resistente al agua",
      "Fácil de limpiar",
      "Aislante térmico"
    ],
    "certifications": [
      "SCS Recycled Content Standard V7-0",
      "Fire Test EN13501-1 — Class B, s1, d0",
      "Surface Burning ASTM E84-16 — Class A",
      "Sound absorption ISO 354:2003 — Class B",
      "OEKO TEX Standard 100 — Class IV"
    ]
  },
  {
    "id": "moducloud-pill",
    "name": "Moducloud Pill",
    "desc": "Nube acústica en forma de píldora de fibra de poliéster, con perfil orgánico y gran superficie de absorción.",
    "imgSrc": "/media/Moducloud_Pill.af331cb4.png",
    "coverImg": "/media/Moducloud_Pill.af331cb4.png",
    "category": "ceiling",
    "categoryLabel": "Nubes acústicas",
    "productType": "Nube acústica tipo píldora suspendida",
    "details": "Nube para tratamiento acústico de perfil tipo píldora. Fabricada en fibra de poliéster con sistema de colganteo directo a losa. Su geometría alargada y redondeada ofrece gran superficie de absorción con un estilo suave y contemporáneo.",
    "benefits": [
      "No tóxico",
      "Sin olor",
      "Resistente al agua",
      "Fácil de limpiar",
      "Aislante térmico"
    ],
    "certifications": [
      "SCS Recycled Content Standard V7-0",
      "Fire Test EN13501-1 — Class B, s1, d0",
      "Surface Burning ASTM E84-16 — Class A",
      "Sound absorption ISO 354:2003 — Class B",
      "OEKO TEX Standard 100 — Class IV"
    ]
  },
  {
    "id": "moducloud-hexa",
    "name": "Moducloud Hexa",
    "desc": "Nube acústica hexagonal de fibra de poliéster, diseñada para composiciones modulares de alto impacto visual.",
    "imgSrc": "/media/Moducloud_Hexa.7349b674.png",
    "coverImg": "/media/Moducloud_Hexa.7349b674.png",
    "category": "ceiling",
    "categoryLabel": "Nubes acústicas",
    "productType": "Nube acústica hexagonal suspendida",
    "details": "Nube para tratamiento acústico de geometría hexagonal. Fabricada en fibra de poliéster con sistema de colganteo directo a losa. Su forma permite componer patrones modulares de panal de alta eficiencia acústica y visual.",
    "benefits": [
      "No tóxico",
      "Sin olor",
      "Resistente al agua",
      "Fácil de limpiar",
      "Aislante térmico"
    ],
    "certifications": [
      "SCS Recycled Content Standard V7-0",
      "Fire Test EN13501-1 — Class B, s1, d0",
      "Surface Burning ASTM E84-16 — Class A",
      "Sound absorption ISO 354:2003 — Class B",
      "OEKO TEX Standard 100 — Class IV"
    ]
  },
  {
    "id": "macrocell-grid",
    "name": "Macrocell Grid",
    "desc": "Plafón acústico modular con células cuadradas de fibra de poliéster, diseñado para configuraciones variables según proyecto.",
    "imgSrc": "/media/Macrocell.7e4bcd8e.png",
    "coverImg": "/media/Macrocell.7e4bcd8e.png",
    "category": "ceiling",
    "categoryLabel": "Plafones acústicos",
    "productType": "Sistema acústico de células cuadradas",
    "details": "Plafón para tratamiento acústico. Células cuadradas de medidas variables compuestas por tiras de 10 cm de peralte, por 12 mm de espesor. Modulado de acuerdo al cajillo contenedor. Suspendido con grilletes y cable de acero directo a losa de 1.50 m.",
    "benefits": [
      "No tóxico",
      "Sin olor",
      "Resistente al agua",
      "Fácil de limpiar",
      "Aislante térmico"
    ],
    "installSystem": [
      "Cable tensor de 1.5 m de largo para anclaje directo a losa",
      "Machimbrado entre tiras para mayor sujeción",
      "Panel de fibra de poliéster en tiras de 10 cm",
      "Grillete directamente a panel",
      "Cable de acero directo a losa de 1.50 m",
      "Modulado de acuerdo al cajillo contenedor"
    ],
    "dimensions": [
      "Largos: De acuerdo a proyecto"
    ],
    "peralte": "20 cm / 30 cm / 60 cm",
    "certifications": [
      "SCS Recycled Content Standard V7-0",
      "Fire Test EN13501-1 — Class B, s1, d0",
      "Surface Burning ASTM E84-16 — Class A",
      "Sound absorption ISO 354:2003 — Class B",
      "OEKO TEX Standard 100 — Class IV"
    ],
    "specsTable": [
      {
        "label": "Largos",
        "value": "De acuerdo a proyecto"
      },
      {
        "label": "Peralte",
        "value": "20 / 30 / 60 cm"
      },
      {
        "label": "Espesor",
        "value": "12 mm / 24 mm (dos placas)"
      },
      {
        "label": "Modulación",
        "value": "De acuerdo al cajillo contenedor"
      },
      {
        "label": "Suspensión",
        "value": "Cable acero 1.5 m + grillete directo a panel"
      },
      {
        "label": "Material",
        "value": "Fibra de poliéster"
      }
    ]
  },
  {
    "id": "macrocell-tri",
    "name": "Macrocell Tri",
    "desc": "Plafón acústico modular con células triangulares de fibra de poliéster, diseñado para proyectos con configuraciones variables.",
    "imgSrc": "/media/Macro_cell_tri.40b42d8f.png",
    "coverImg": "/media/Macro_cell_tri.40b42d8f.png",
    "category": "ceiling",
    "categoryLabel": "Plafones acústicos",
    "productType": "Sistema acústico de células triangulares",
    "details": "Plafón para tratamiento acústico. Células triangulares de medidas variables compuestas por tiras de 30 a 60 cm de peralte, por 12 mm de espesor. Modulado de acuerdo al cajillo contenedor. Suspendido con grillete directo a panel y cable de acero directo a losa de 1.50 m.",
    "benefits": [
      "No tóxico",
      "Sin olor",
      "Resistente al agua",
      "Fácil de limpiar",
      "Aislante térmico"
    ],
    "installSystem": [
      "Cable tensor de 1.5 m de largo para anclaje directo a losa",
      "Grillete directo a panel",
      "Panel de 12 mm",
      "Cable de acero directo a losa de 1.50 m",
      "Modulado de acuerdo al cajillo contenedor"
    ],
    "dimensions": [
      "Largo: 2.40 m"
    ],
    "peralte": "30 cm / 60 cm",
    "certifications": [
      "SCS Recycled Content Standard V7-0",
      "Fire Test EN13501-1 — Class B, s1, d0",
      "Surface Burning ASTM E84-16 — Class A",
      "Sound absorption ISO 354:2003 — Class B",
      "OEKO TEX Standard 100 — Class IV"
    ],
    "specsTable": [
      {
        "label": "Largo",
        "value": "2.40 m"
      },
      {
        "label": "Peralte",
        "value": "30 / 60 cm"
      },
      {
        "label": "Espesor",
        "value": "12 mm / 24 mm (dos placas)"
      },
      {
        "label": "Modulación",
        "value": "De acuerdo al cajillo contenedor"
      },
      {
        "label": "Suspensión",
        "value": "Cable acero 1.5 m + grillete directo a panel"
      },
      {
        "label": "Material",
        "value": "Fibra de poliéster"
      }
    ]
  },
  {
    "id": "modugrid-circle",
    "name": "Modugrid Circle",
    "desc": "Grilla modular circular de perfiles lineales para techos abiertos con integración óptima con instalaciones MEP.",
    "imgSrc": "/media/modugrid.15003a66.png",
    "coverImg": "/media/modugrid.15003a66.png",
    "category": "ceiling",
    "categoryLabel": "Grillas modulares",
    "productType": "Grilla modular circular",
    "details": "Sistema de grilla modular conformado por perfiles lineales perpendiculares suspendidos. Ofrece integración óptima con instalaciones MEP y flexibilidad total en diseño.",
    "benefits": [
      "No tóxico",
      "Sin olor",
      "Resistente al agua",
      "Fácil de limpiar",
      "Aislante térmico"
    ],
    "certifications": [
      "SCS Recycled Content Standard V7-0",
      "Fire Test EN13501-1 — Class B, s1, d0",
      "Surface Burning ASTM E84-16 — Class A",
      "Sound absorption ISO 354:2003 — Class B",
      "OEKO TEX Standard 100 — Class IV"
    ]
  }
];
export const wallProducts: Product[] = [
  {
    "id": "wall-panel",
    "name": "Wall Panel",
    "desc": "Panel acústico de fibra de poliéster para muro, con ranurado en V y diseños personalizados según proyecto.",
    "imgSrc": "/media/Wall_panel.fc53508a.png",
    "coverImg": "/media/Wall_panel.fc53508a.png",
    "category": "wall",
    "categoryLabel": "Paneles acústicos para muro",
    "productType": "Panel acústico ranurado",
    "details": "Tablero de fibra de poliéster de 12 mm de espesor, color a elegir del catálogo con ranurado en V con diseño especial aprobado por el cliente. Apertura de la ranura 10 mm. Ranurados: Soft Density (SD), Medium Density (MD) y High Density (HD). Todos nuestros diseños de muros pueden ajustarse a cualquier medida de acuerdo al proyecto.",
    "benefits": [
      "No tóxico",
      "Sin olor",
      "Resistente al agua",
      "Fácil de limpiar",
      "Aislante térmico"
    ],
    "installSystem": [
      "Instalación fácil",
      "Pegado directo a muro con pegamento de alta resistencia",
      "Ranurado a 45 grados VNOTCH",
      "Diseño especial aprobado por el cliente"
    ],
    "designs": [
      "Diseños personalizados",
      "Soft Density (SD)",
      "Medium Density (MD)",
      "High Density (HD)"
    ],
    "dimensions": [
      "Largo: 2.40 m",
      "Ancho: 1.20 m"
    ],
    "peralte": "Espesor: 12 mm / 24 mm",
    "certifications": [
      "SCS Recycled Content Standard V7-0",
      "Fire Test EN13501-1 — Class B, s1, d0",
      "Surface Burning ASTM E84-16 — Class A",
      "Sound absorption ISO 354:2003 — Class B",
      "OEKO TEX Standard 100 — Class IV"
    ],
    "specsTable": [
      {
        "label": "Largo",
        "value": "2.40 m"
      },
      {
        "label": "Ancho",
        "value": "1.20 m"
      },
      {
        "label": "Espesor",
        "value": "12 mm / 24 mm (dos placas)"
      },
      {
        "label": "Apertura ranura",
        "value": "10 mm"
      },
      {
        "label": "Ranurado",
        "value": "SD / MD / HD (VNOTCH 45°)"
      },
      {
        "label": "Material",
        "value": "Fibra de poliéster"
      },
      {
        "label": "Instalación",
        "value": "Pegado directo a muro"
      }
    ]
  },
  {
    "id": "wall-soft-density",
    "name": "Wall Soft Density",
    "desc": "Panel acústico mural de fibra de poliéster con ranurado de baja densidad (SD), para una estética limpia y absorción equilibrada.",
    "imgSrc": "/media/Wall_panel.fc53508a.png",
    "coverImg": "/media/Wall_panel.fc53508a.png",
    "category": "wall",
    "categoryLabel": "Paneles acústicos para muro",
    "productType": "Panel acústico ranurado Soft Density",
    "details": "Panel mural de fibra de poliéster de 12 mm con ranurado VNOTCH de baja densidad (SD). Apertura de ranura 10 mm con menor frecuencia de líneas, generando un patrón más abierto y una estética suave. Pegado directo a muro. Disponible en todos los colores Luft.",
    "benefits": [
      "No tóxico",
      "Sin olor",
      "Resistente al agua",
      "Fácil de limpiar",
      "Aislante térmico"
    ],
    "installSystem": [
      "Pegado directo a muro con pegamento de alta resistencia",
      "Ranurado a 45 grados VNOTCH — Soft Density"
    ],
    "designs": [
      "Soft Density (SD)"
    ],
    "dimensions": [
      "Largo: 2.40 m",
      "Ancho: 1.20 m"
    ],
    "peralte": "Espesor: 12 mm / 24 mm",
    "certifications": [
      "SCS Recycled Content Standard V7-0",
      "Fire Test EN13501-1 — Class B, s1, d0",
      "Surface Burning ASTM E84-16 — Class A",
      "Sound absorption ISO 354:2003 — Class B",
      "OEKO TEX Standard 100 — Class IV"
    ],
    "specsTable": [
      {
        "label": "Largo",
        "value": "2.40 m"
      },
      {
        "label": "Ancho",
        "value": "1.20 m"
      },
      {
        "label": "Espesor",
        "value": "12 mm / 24 mm (dos placas)"
      },
      {
        "label": "Apertura ranura",
        "value": "10 mm"
      },
      {
        "label": "Ranurado",
        "value": "Soft Density — VNOTCH 45°"
      },
      {
        "label": "Material",
        "value": "Fibra de poliéster"
      },
      {
        "label": "Instalación",
        "value": "Pegado directo a muro"
      }
    ]
  },
  {
    "id": "wall-medium-density",
    "name": "Wall Medium Density",
    "desc": "Panel acústico mural de fibra de poliéster con ranurado de densidad media (MD), balanceando textura visual y desempeño acústico.",
    "imgSrc": "/media/Wall_panel.fc53508a.png",
    "coverImg": "/media/Wall_panel.fc53508a.png",
    "category": "wall",
    "categoryLabel": "Paneles acústicos para muro",
    "productType": "Panel acústico ranurado Medium Density",
    "details": "Panel mural de fibra de poliéster de 12 mm con ranurado VNOTCH de densidad media (MD). El patrón intermedio equilibra textura visual y superficie acústica activa. Pegado directo a muro. Disponible en todos los colores Luft.",
    "benefits": [
      "No tóxico",
      "Sin olor",
      "Resistente al agua",
      "Fácil de limpiar",
      "Aislante térmico"
    ],
    "installSystem": [
      "Pegado directo a muro con pegamento de alta resistencia",
      "Ranurado a 45 grados VNOTCH — Medium Density"
    ],
    "designs": [
      "Medium Density (MD)"
    ],
    "dimensions": [
      "Largo: 2.40 m",
      "Ancho: 1.20 m"
    ],
    "peralte": "Espesor: 12 mm / 24 mm",
    "certifications": [
      "SCS Recycled Content Standard V7-0",
      "Fire Test EN13501-1 — Class B, s1, d0",
      "Surface Burning ASTM E84-16 — Class A",
      "Sound absorption ISO 354:2003 — Class B",
      "OEKO TEX Standard 100 — Class IV"
    ],
    "specsTable": [
      {
        "label": "Largo",
        "value": "2.40 m"
      },
      {
        "label": "Ancho",
        "value": "1.20 m"
      },
      {
        "label": "Espesor",
        "value": "12 mm / 24 mm (dos placas)"
      },
      {
        "label": "Apertura ranura",
        "value": "10 mm"
      },
      {
        "label": "Ranurado",
        "value": "Medium Density — VNOTCH 45°"
      },
      {
        "label": "Material",
        "value": "Fibra de poliéster"
      },
      {
        "label": "Instalación",
        "value": "Pegado directo a muro"
      }
    ]
  },
  {
    "id": "wall-high-density",
    "name": "Wall High Density",
    "desc": "Panel acústico mural de fibra de poliéster con ranurado de alta densidad (HD), máxima superficie activa y textura pronunciada.",
    "imgSrc": "/media/Wall_panel.fc53508a.png",
    "coverImg": "/media/Wall_panel.fc53508a.png",
    "category": "wall",
    "categoryLabel": "Paneles acústicos para muro",
    "productType": "Panel acústico ranurado High Density",
    "details": "Panel mural de fibra de poliéster de 12 mm con ranurado VNOTCH de alta densidad (HD). Mayor frecuencia de ranuras maximiza la superficie acústica activa con una textura pronunciada y ritmo visual intenso. Pegado directo a muro. Disponible en todos los colores Luft.",
    "benefits": [
      "No tóxico",
      "Sin olor",
      "Resistente al agua",
      "Fácil de limpiar",
      "Aislante térmico"
    ],
    "installSystem": [
      "Pegado directo a muro con pegamento de alta resistencia",
      "Ranurado a 45 grados VNOTCH — High Density"
    ],
    "designs": [
      "High Density (HD)"
    ],
    "dimensions": [
      "Largo: 2.40 m",
      "Ancho: 1.20 m"
    ],
    "peralte": "Espesor: 12 mm / 24 mm",
    "certifications": [
      "SCS Recycled Content Standard V7-0",
      "Fire Test EN13501-1 — Class B, s1, d0",
      "Surface Burning ASTM E84-16 — Class A",
      "Sound absorption ISO 354:2003 — Class B",
      "OEKO TEX Standard 100 — Class IV"
    ],
    "specsTable": [
      {
        "label": "Largo",
        "value": "2.40 m"
      },
      {
        "label": "Ancho",
        "value": "1.20 m"
      },
      {
        "label": "Espesor",
        "value": "12 mm / 24 mm (dos placas)"
      },
      {
        "label": "Apertura ranura",
        "value": "10 mm"
      },
      {
        "label": "Ranurado",
        "value": "High Density — VNOTCH 45°"
      },
      {
        "label": "Material",
        "value": "Fibra de poliéster"
      },
      {
        "label": "Instalación",
        "value": "Pegado directo a muro"
      }
    ]
  },
  {
    "id": "wall-acustile",
    "name": "Wall Acustile",
    "desc": "Panel acústico mural de fibra de poliéster con superficie texturizada de relieve irregular, disponible en la gama completa de colores Luft.",
    "imgSrc": "/media/Wall_Acustile.1e015f17.png",
    "coverImg": "/media/Wall_Acustile.1e015f17.png",
    "category": "wall",
    "categoryLabel": "Paneles acústicos para muro",
    "productType": "Panel acústico texturizado",
    "details": "Panel para tratamiento acústico mural fabricado en fibra de poliéster de 12 mm de espesor. Su superficie de relieve irregular combina el desempeño acústico con una estética distintiva. Instalación por pegado directo a muro. Disponible en la gama completa de 20 colores Luft.",
    "benefits": [
      "No tóxico",
      "Sin olor",
      "Resistente al agua",
      "Fácil de limpiar",
      "Aislante térmico"
    ],
    "installSystem": [
      "Pegado directo a muro con pegamento de alta resistencia",
      "Superficie texturizada de relieve irregular"
    ],
    "dimensions": [
      "Largo: 2.40 m",
      "Ancho: 1.20 m"
    ],
    "peralte": "Espesor: 12 mm / 24 mm",
    "certifications": [
      "SCS Recycled Content Standard V7-0",
      "Fire Test EN13501-1 — Class B, s1, d0",
      "Surface Burning ASTM E84-16 — Class A",
      "Sound absorption ISO 354:2003 — Class B",
      "OEKO TEX Standard 100 — Class IV"
    ],
    "specsTable": [
      {
        "label": "Largo",
        "value": "2.40 m"
      },
      {
        "label": "Ancho",
        "value": "1.20 m"
      },
      {
        "label": "Espesor",
        "value": "12 mm / 24 mm (dos placas)"
      },
      {
        "label": "Superficie",
        "value": "Relieve irregular texturizado"
      },
      {
        "label": "Material",
        "value": "Fibra de poliéster"
      },
      {
        "label": "Instalación",
        "value": "Pegado directo a muro"
      }
    ]
  },
  {
    "id": "wall-3d",
    "name": "Wall 3D",
    "desc": "Revestimiento mural tridimensional de fibra de poliéster con geometría en relieve, combinando impacto visual con absorción acústica.",
    "imgSrc": "/media/Wall_3d.c381bd83.png",
    "coverImg": "/media/Wall_3d.c381bd83.png",
    "category": "wall",
    "categoryLabel": "Paneles acústicos para muro",
    "productType": "Panel acústico tridimensional",
    "details": "Sistema de revestimiento mural con geometría tridimensional en relieve fabricado en fibra de poliéster de 12 mm de espesor. Crea profundidad visual en la superficie del muro y genera una cámara de aire entre el panel y la estructura que potencia la absorción acústica. Disponible en diseños personalizados y en la gama completa de colores Luft.",
    "benefits": [
      "No tóxico",
      "Sin olor",
      "Resistente al agua",
      "Fácil de limpiar",
      "Aislante térmico"
    ],
    "installSystem": [
      "Pegado directo a muro con pegamento de alta resistencia",
      "Cámara de aire entre panel y muro para mayor absorción"
    ],
    "designs": [
      "Diseños personalizados"
    ],
    "dimensions": [
      "Largo: 2.40 m",
      "Ancho: 1.20 m"
    ],
    "peralte": "Espesor: 12 mm / 24 mm",
    "certifications": [
      "SCS Recycled Content Standard V7-0",
      "Fire Test EN13501-1 — Class B, s1, d0",
      "Surface Burning ASTM E84-16 — Class A",
      "Sound absorption ISO 354:2003 — Class B",
      "OEKO TEX Standard 100 — Class IV"
    ],
    "specsTable": [
      {
        "label": "Largo",
        "value": "2.40 m"
      },
      {
        "label": "Ancho",
        "value": "1.20 m"
      },
      {
        "label": "Espesor",
        "value": "12 mm / 24 mm (dos placas)"
      },
      {
        "label": "Geometría",
        "value": "Tridimensional en relieve"
      },
      {
        "label": "Material",
        "value": "Fibra de poliéster"
      },
      {
        "label": "Instalación",
        "value": "Pegado directo a muro"
      }
    ]
  }
];
export const otherProducts: Product[] = [
  {
    "id": "table-screens",
    "name": "Table Screens",
    "desc": "Divisor acústico curvo de fieltro para espacios de trabajo",
    "imgSrc": "/media/Table_Screen.19c17b61.png",
    "coverImg": "/media/Table_Screen-1.19c17b61.png",
    "category": "other",
    "categoryLabel": "Ready to use",
    "details": "Divisor acústico curvo de fieltro para espacios de trabajo, pensado para reducir el ruido entre puestos sin cerrar el espacio.",
    "benefits": [
      "No tóxico",
      "Sin olor",
      "Fácil de limpiar",
      "Instalación sencilla"
    ]
  }
];
export const products: Product[] = [...ceilingProducts, ...wallProducts, ...otherProducts];
export const ceilingFamilies: Family[] = [
  {
    "id": "baffles",
    "name": "Baffles",
    "category": "ceiling",
    "coverImg": "/media/Baffle_Slim.08d1de13.png",
    "desc": "Sistemas de baffles acústicos de fibra de poliéster: desde banderines simples hasta racks suspendidos en parrilla.",
    "productIds": [
      "baffle-slim",
      "baffle-box"
    ]
  },
  {
    "id": "moducloud",
    "name": "Moducloud",
    "category": "ceiling",
    "coverImg": "/media/Moducloud.b90cc918.png",
    "desc": "Nubes acústicas suspendidas en múltiples geometrías: círculo, cuadrado, rectángulo, triángulo, píldora y hexágono.",
    "productIds": [
      "moducloud-circle",
      "moducloud-square",
      "moducloud-rectangle",
      "moducloud-triangle",
      "moducloud-pill",
      "moducloud-hexa"
    ]
  },
  {
    "id": "macrocell",
    "name": "Macrocell",
    "category": "ceiling",
    "coverImg": "/media/Macrocell.7e4bcd8e.png",
    "desc": "Plafones modulares de células cuadradas y triangulares de fibra de poliéster para tratamiento acústico de gran formato.",
    "productIds": [
      "macrocell-grid",
      "macrocell-tri"
    ]
  },
  {
    "id": "modugrid",
    "name": "Modugrid",
    "category": "ceiling",
    "coverImg": "/media/modugrid.15003a66.png",
    "desc": "Grillas modulares de perfiles lineales suspendidos, con integración óptima para instalaciones MEP y diseño abierto.",
    "productIds": [
      "modugrid-circle"
    ]
  }
];
export const wallFamilies: Family[] = [
  {
    "id": "wall-panel-family",
    "name": "Wall Panel",
    "category": "wall",
    "coverImg": "/media/Wall_panel.fc53508a.png",
    "desc": "Paneles acústicos murales ranurados en tres densidades: Soft, Medium y High Density, con ranurado VNOTCH a 45°.",
    "productIds": [
      "wall-panel",
      "wall-soft-density",
      "wall-medium-density",
      "wall-high-density"
    ]
  },
  {
    "id": "wall-acustile-family",
    "name": "Wall Acustile",
    "category": "wall",
    "coverImg": "/media/Wall_Acustile.1e015f17.png",
    "desc": "Panel mural de fibra de poliéster con superficie de relieve irregular, combinando desempeño acústico y estética distintiva.",
    "productIds": [
      "wall-acustile"
    ]
  },
  {
    "id": "wall-3d-family",
    "name": "Wall 3D",
    "category": "wall",
    "coverImg": "/media/Wall_3d.c381bd83.png",
    "desc": "Revestimiento mural tridimensional en relieve que genera cámara de aire y potencia la absorción acústica.",
    "productIds": [
      "wall-3d"
    ]
  }
];
export const projects: Project[] = [
  {
    "id": "oficinas-lg",
    "name": "Oficinas LG",
    "location": "Ciudad de México",
    "diseno": "Guillermo Almazán | Marca Architecture + José Kably Marcos",
    "panelAcustico": "Luft / IHO Espacios",
    "soluciones": "Macrocell",
    "tags": [
      "ceiling"
    ],
    "imgSrc": "/media/LG1.d4ee58e6.png",
    "wide": true,
    "descripcion": "Proyecto de alta complejidad por la instalación de un plafón Macrocell compuesto por más de 800 piezas ensambladas entre sí para percibirse como una sola pieza continua. El diseño contempló ajustes técnicos alrededor de columnas, sistemas HVAC, salidas contra incendios y detectores de humo. La coordinación con el despacho de diseño y la constructora fue clave para resolver el proyecto con precisión milimétrica."
  },
  {
    "id": "compania-transporte",
    "name": "Oficinas Compañía de Transporte",
    "location": "Ciudad de México",
    "diseno": "Form Projects",
    "constructora": "T4",
    "panelAcustico": "Luft / IHO Espacios",
    "soluciones": "Baffle Rack + Wall Panel",
    "tags": [
      "wall",
      "ceiling"
    ],
    "imgSrc": "/media/Didi_portada-1.f4936e5b.png",
    "wide": false,
    "descripcion": "El proyecto incluyó recubrimiento acústico en muros, baffle racks en privados y una solución especial para luminarias lineales. El reto principal fue desarrollar recubrimientos acústicos para tramos de luminarias de hasta 5 metros, con longitudes variables por la geometría del edificio. Luft resolvió el proyecto con diseño detallado, desgloses por tramo y planos precisos de instalación."
  },
  {
    "id": "empresa-streaming",
    "name": "Oficinas Empresa de Streaming",
    "location": "Ciudad de México",
    "diseno": "Oxígeno Arquitectura",
    "constructora": "GAYA",
    "panelAcustico": "Luft / IHO Espacios",
    "soluciones": "Wall Panel",
    "tags": [
      "wall"
    ],
    "imgSrc": "/media/Oficina_Empresa_de_Streaming.fc0cc9e8.jpg",
    "wide": false,
    "descripcion": "Uno de los primeros grandes desafíos de la marca. Se instaló wall panel con uno de sus ranurados más populares y colores personalizados solicitados por el cliente. También se integró producto 3D Wall, generando volumen, ritmo y una cámara de aire entre muro y piezas, lo que ayudó a reducir la reverberación y mejorar el confort acústico del espacio."
  },
  {
    "id": "departamento-condesa",
    "name": "Departamento Condesa",
    "location": "Ciudad de México",
    "diseno": "La Isla Interiorismo",
    "panelAcustico": "Luft / IHO Espacios",
    "soluciones": "Wall Panel",
    "tags": [
      "wall"
    ],
    "imgSrc": "/media/Departamento_Condesa.4e657e48.jpg",
    "wide": false,
    "descripcion": "Proyecto que demuestra la capacidad de Luft para adaptarse a distintos géneros arquitectónicos — desde residencial hasta hotelero o corporativo — apoyándose en su gama de colores y en soluciones acústicas aplicables a diferentes escalas."
  },
  {
    "id": "maestros-joyeros",
    "name": "Maestros Joyeros",
    "location": "Ciudad de México",
    "diseno": "Luft",
    "panelAcustico": "Luft / IHO Espacios",
    "soluciones": "Modu Cloud + Wall Panel",
    "tags": [
      "ceiling"
    ],
    "imgSrc": "/media/MaestrosJoyeros1.ca5bee57.jpg",
    "wide": false,
    "descripcion": "Proyecto diseñado y ejecutado íntegramente por Luft, combinando nubes acústicas Moducloud con revestimiento mural Wall Panel. Una solución integral que demuestra las capacidades de diseño y manufactura del equipo Luft aplicadas a un espacio de exhibición de alta gama."
  },
  {
    "id": "farmacias-ahorro",
    "name": "Corporativo Farmacias del Ahorro",
    "location": "Monterrey",
    "diseno": "Viviano Alberto Villareal-Bueron | Mass Operations",
    "panelAcustico": "Luft / IHO Espacios",
    "soluciones": "Macrocell",
    "tags": [
      "wall",
      "ceiling"
    ],
    "imgSrc": "/media/metalocus_mass_operations_farmacia-del-ahorro-11.60ade201.png",
    "wide": true,
    "descripcion": "Corporativo de gran escala en Monterrey donde se implementó el sistema Macrocell de Luft. La solución respondió a los requerimientos acústicos y estéticos del proyecto, con coordinación técnica estrecha con el despacho de diseño Mass Operations para lograr una integración impecable con los demás sistemas del edificio."
  },
  {
    "id": "oficinas-hyundai",
    "name": "Oficinas Hyundai",
    "location": "Ciudad de México",
    "diseno": "Oxígeno Arquitectura",
    "panelAcustico": "Luft / IHO Espacios",
    "soluciones": "Wall Panel + Moducloud",
    "tags": [
      "wall",
      "ceiling"
    ],
    "imgSrc": "/media/Officinas_Hyundai.62e3609e.jpg",
    "wide": false,
    "descripcion": "Proyecto con retos técnicos importantes por el desarrollo de nubes acústicas en forma de anillo con diámetro fuera de estándar: 2.40 m. Luft diseñó la pieza desde cero, dividiéndola en tres secciones independientes con estructura interna para que visualmente pareciera una sola unidad. Como las piezas no podían ingresar por el montacargas, se ensamblaron en sitio."
  },
  {
    "id": "atlas-design",
    "name": "Atlas Design Shop",
    "location": "San Pedro Garza García, Nuevo León",
    "diseno": "\"De todas formas [anyway]\", Marco Treviño — comisionada por JDE Design",
    "panelAcustico": "Luft / IHO Espacios",
    "soluciones": "Moducloud + Wall Panel",
    "tags": [
      "ceiling"
    ],
    "imgSrc": "/media/Atlas2.0eddf858.png",
    "wide": false,
    "descripcion": "Espacio comercial de diseño en San Pedro Garza García donde Luft integró nubes Moducloud y revestimiento Wall Panel en una propuesta pensada desde la estética tanto como desde la acústica. Un proyecto que muestra cómo la solución acústica puede convertirse en el elemento central del concepto de diseño."
  },
  {
    "id": "aeropuerto-juan-santamaria",
    "name": "Aeropuerto Juan Santamaría",
    "location": "Costa Rica",
    "diseno": "Por definir",
    "panelAcustico": "Luft / IHO Espacios",
    "soluciones": "Moducloud",
    "tags": [
      "ceiling"
    ],
    "imgSrc": "/media/Aeropuerto_portada.070c7e0f.png",
    "wide": true,
    "descripcion": "Proyecto de gran escala en el Aeropuerto Internacional Juan Santamaría en Costa Rica, donde se implementaron nubes acústicas Moducloud para el control acústico de sus terminales. La instalación responde a los retos técnicos propios de espacios aeroportuarios de alto tráfico: grandes alturas libres, geometrías complejas y requerimientos estrictos de seguridad contra incendios."
  }
];
export const colors = [
  { label: "Across", swatch: "/media/Across.kp31.jpg", category: "essential" },
  { label: "Ash", swatch: "/media/Ash.40c63d75.png", category: "essential" },
  { label: "Blueberry", swatch: "/media/Blueberry.cd73de2e.png", category: "essential" },
  { label: "Cammel", swatch: "/media/Cammel.01660e5b.png", category: "essential" },
  { label: "Charcoal", swatch: "/media/Charcoal.72cfe852.png", category: "essential" },
  { label: "Cherry", swatch: "/media/Cherry.c8406b91.png", category: "essential" },
  { label: "Citrus", swatch: "/media/Citrus.kp49.jpg", category: "essential" },
  { label: "Cyan", swatch: "/media/Cyan.7505810a.png", category: "essential" },
  { label: "Dark Grey", swatch: "/media/Dark_Grey.bc7cf5c8.png", category: "essential" },
  { label: "Denim Blue", swatch: "/media/Denim_Blue.1d2e92d2.png", category: "essential" },
  { label: "Emerald", swatch: "/media/Emerald.090635e5.png", category: "essential" },
  { label: "Frog", swatch: "/media/Frog.kp14.jpg", category: "essential" },
  { label: "Grasshopper", swatch: "/media/Grasshopper.kp13.jpg", category: "essential" },
  { label: "Jet Black", swatch: "/media/Jet_Black-1.ef9110ec.png", category: "essential" },
  { label: "Late", swatch: "/media/Late.kp05.jpg", category: "essential" },
  { label: "Marble", swatch: "/media/Marble-1.7b5843f7.png", category: "essential" },
  { label: "Olive", swatch: "/media/Olive.kp32.jpg", category: "essential" },
  { label: "Pink", swatch: "/media/Pink.kp46.jpg", category: "essential" },
  { label: "Pumkin", swatch: "/media/Pumkin.kp03.jpg", category: "essential" },
  { label: "Purple", swatch: "/media/Purple.kp19.jpg", category: "essential" },
  { label: "Storm", swatch: "/media/Storm-1.e9c28986.png", category: "essential" },
  { label: "Sunshine", swatch: "/media/Sunshine.jpg", category: "essential" },
  { label: "Taro", swatch: "/media/Taro.kp107.jpg", category: "essential" },
  { label: "Taupe", swatch: "/media/Taupe-1.627a2183.png", category: "essential" },
  { label: "Aqua", swatch: "/media/Aqua.b399de21.png", category: "signature" },
  { label: "Blue Powder", swatch: "/media/Blue_Powder.aa9e31a0.png", category: "signature" },
  { label: "Brick", swatch: "/media/Brick.bz48.jpg", category: "signature" },
  { label: "Deep Teal", swatch: "/media/deep_teal.7ff98dd1.png", category: "signature" },
  { label: "Lemon", swatch: "/media/Lemon-1.03ca36dc.png", category: "signature" },
  { label: "Light Blue", swatch: "/media/Light_Blue-1.12f004e4.png", category: "signature" },
  { label: "Tangerine", swatch: "/media/Tangerine-1.2545309c.png", category: "signature" },
  { label: "Valentine", swatch: "/media/Valentine-1.67039f47.png", category: "signature" },
  { label: "Wood", swatch: "/media/Wood.kp04.jpg", category: "print" },
] as const;

export function paletteFor<T extends Swatch>(palette: readonly T[], disabled: readonly string[] | undefined) {
  if (!disabled?.length) return palette;
  const blocked = new Set(disabled);
  return palette.filter((color) => !blocked.has(color.label));
}
export const assets = {
  "logo": "/media/Disen_o_sin_ti_tulo__11_.45820d79.png",
  "hero": "/media/animacion_inicio_luft__3_.ba723efc.mp4",
  "manufacturaVideo": "/media/Manufactura_Web.bfa9f383.mp4",
  "nosotrosVideo": "/media/download__1_.5af5c01f.mp4",
  "philosophy": "/media/metalocus_mass_operations_farmacia-del-ahorro-11.60ade201.png",
  "manufacturaStill": "/media/Fabricacio_n_de_precisio_n_Portada_cambio-1.5e265ca1.png",
  "wallsCover": "/media/Walls_cover.2f850113.png",
  "atlas": "/media/Atlas2.0eddf858.png"
};
export const homeSolutions = [
  {
    "image": "/media/Aeropuerto_portada.070c7e0f.png",
    "productId": "moducloud-circle"
  },
  {
    "image": "/media/Atlas2.0eddf858.png",
    "productId": "moducloud-circle"
  },
  {
    "image": "/media/SaludDigna1.42f0a7fe.png",
    "productId": "baffle-slim"
  },
  {
    "image": "/media/LG1.d4ee58e6.png",
    "productId": "macrocell-grid"
  },
  {
    "image": "/media/WallPanel_Portada_-1.f17f9f44.jpg",
    "productId": "wall-panel"
  }
];
export const baffleSlimVariants = {
  "simple": "/media/Baffle_Slim-1.14187b4d.png",
  "wave": "/media/Baffle_wave.2fc758a3.png",
  "zigzag": "/media/Baffle_Zig_Zag.96972389.png",
  "rack": "/media/Baffle_Rack_Slim-1.d563d3af.png",
  "rackWave": "/media/Baffle_Rack_wave.8aa5e315.png",
  "rackZigzag": "/media/Baffle_Rack_Zig_Zag.1f4b819f.png",
  "rackBox": "/media/Baffle_Rack_Box.dcd6087b.png"
};

export function getProduct(id: string) {
  return products.find((product) => product.id === id);
}

export function getFamily(id: string) {
  return [...ceilingFamilies, ...wallFamilies].find((family) => family.id === id);
}

export function getProject(id: string) {
  return projects.find((project) => project.id === id);
}

export function familyProducts(family: Family) {
  return family.productIds
    .map((id) => getProduct(id))
    .filter((product): product is Product => Boolean(product));
}
