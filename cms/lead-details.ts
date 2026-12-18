export type LeadDetails = {
  empresa: string;
  ciudad: string;
  pais: string;
  tipo: string;
  tipoOtro: string;
  interes: string;
  color: string;
  privacidad: boolean;
  nota: string;
};

type TextField = "empresa" | "ciudad" | "pais" | "interes" | "color";

const LEGACY: Array<[TextField, RegExp]> = [
  ["empresa", /^Empresa:\s*(.*)$/],
  ["ciudad", /^Ciudad:\s*(.*)$/],
  ["pais", /^País:\s*(.*)$/],
  ["interes", /^Artículo de interés:\s*(.*)$/],
  ["color", /^Color:\s*(.*)$/],
];

function text(value: unknown) {
  return typeof value === "string" ? value.trim() : "";
}

export function serializeLeadDetails(details: LeadDetails) {
  return JSON.stringify({ v: 1, ...details });
}

export function parseLeadMessage(message: string): LeadDetails {
  const trimmed = message.trim();
  if (trimmed.startsWith("{")) {
    try {
      const data = JSON.parse(trimmed) as Record<string, unknown>;
      if (data.v === 1) {
        return {
          empresa: text(data.empresa),
          ciudad: text(data.ciudad),
          pais: text(data.pais),
          tipo: text(data.tipo),
          tipoOtro: text(data.tipoOtro),
          interes: text(data.interes),
          color: text(data.color),
          privacidad: data.privacidad === true,
          nota: text(data.nota),
        };
      }
    } catch {
      // The older rows keep the contact fields written as labeled lines.
    }
  }
  return parseLegacy(trimmed);
}

function parseLegacy(message: string): LeadDetails {
  const details: LeadDetails = {
    empresa: "",
    ciudad: "",
    pais: "",
    tipo: "",
    tipoOtro: "",
    interes: "",
    color: "",
    privacidad: false,
    nota: "",
  };
  const notes: string[] = [];
  let recognized = false;

  for (const line of message.split(/\r?\n/)) {
    const value = line.trim();
    if (!value) continue;
    if (value === "Aceptó el aviso de privacidad.") {
      details.privacidad = true;
      recognized = true;
      continue;
    }
    const project = value.match(/^Tipo de proyecto:\s*(.+)$/);
    if (project) {
      const other = project[1].match(/^Otro\s+[—–-]\s+(.+)$/);
      details.tipo = other ? "Otro" : project[1].trim();
      details.tipoOtro = other ? other[1].trim() : "";
      recognized = true;
      continue;
    }
    const field = LEGACY.find(([, pattern]) => pattern.test(value));
    if (field) {
      details[field[0]] = value.match(field[1])?.[1]?.trim() ?? "";
      recognized = true;
      continue;
    }
    notes.push(value);
  }

  details.nota = recognized ? notes.join("\n") : message.trim();
  return details;
}

export function leadFieldRows(details: LeadDetails): Array<[string, string]> {
  const rows: Array<[string, string]> = [
    ["Empresa", details.empresa],
    ["Ciudad", details.ciudad],
    ["País", details.pais],
    ["Tipo de proyecto", details.tipo],
    ["Especificación", details.tipoOtro],
    ["Artículo de interés", details.interes],
    ["Color", details.color],
  ];
  return rows.filter(([, value]) => value);
}
