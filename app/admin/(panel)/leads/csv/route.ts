import { parseLeadMessage } from "@/cms/lead-details";
import { site } from "@/cms/config";
import { requireSession } from "@/cms/session";
import { store } from "@/cms/store";
import { LEAD_LABELS } from "@/cms/text";

function cell(value: string) {
  if (/[",\n]/.test(value)) return `"${value.replaceAll('"', '""')}"`;
  return value;
}

export async function GET() {
  if (!site.modules.leads.enabled) return new Response("Not found", { status: 404 });
  await requireSession();
  const leads = await store().listLeads();
  const rows = leads.map((lead) => ({ lead, details: parseLeadMessage(lead.message) }));
  const includeNote = rows.some(({ details }) => details.nota);
  const header = [
    "Fecha",
    "Nombre",
    "Correo",
    "Empresa",
    "Ciudad",
    "País",
    "Tipo de proyecto",
    "Especificación",
    "Artículo de interés",
    "Color",
    "Privacidad",
    "Estado",
    ...(includeNote ? ["Mensaje"] : []),
  ];
  const lines = [
    header.join(","),
    ...rows.map(({ lead, details }) =>
      [
        lead.createdAt,
        lead.name,
        lead.email,
        details.empresa,
        details.ciudad,
        details.pais,
        details.tipo,
        details.tipoOtro,
        details.interes,
        details.color,
        details.privacidad ? "Sí" : "",
        LEAD_LABELS[lead.status],
        ...(includeNote ? [details.nota] : []),
      ]
        .map(cell)
        .join(","),
    ),
  ];
  return new Response(`\uFEFF${lines.join("\n")}`, {
    headers: {
      "content-type": "text/csv; charset=utf-8",
      "content-disposition": "attachment; filename=mensajes.csv",
    },
  });
}
