import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { setLeadStatus } from "@/app/admin/content-actions";
import { DeleteLeadButton } from "@/components/admin/delete-lead-button";
import { ButtonLink, EmptyState, PageHeader, cn } from "@/components/admin/ui";
import { leadFieldRows, parseLeadMessage } from "@/cms/lead-details";
import { site } from "@/cms/config";
import { requireSession } from "@/cms/session";
import { store } from "@/cms/store";
import { LEAD_LABELS, canWrite, formatWhen, type LeadStatus } from "@/cms/text";

export const metadata: Metadata = { title: "Mensajes" };

const LIGHT: Record<LeadStatus, { lens: string; glow: string }> = {
  new: { lens: "bg-red-500", glow: "shadow-[0_0_8px] shadow-red-500" },
  contacted: { lens: "bg-amber-400", glow: "shadow-[0_0_8px] shadow-amber-400" },
  closed: { lens: "bg-emerald-500", glow: "shadow-[0_0_8px] shadow-emerald-500" },
};

function LeadSignal({
  id,
  name,
  status,
  editable,
}: {
  id: string;
  name: string;
  status: LeadStatus;
  editable: boolean;
}) {
  const lights = (Object.keys(LEAD_LABELS) as LeadStatus[]).map((value) => {
    const active = value === status;
    const className = "flex items-center gap-2 rounded-full px-1 py-0.5 text-left";
    const content = (
      <>
        <span
          className={cn(
            "size-3 shrink-0 rounded-full",
            LIGHT[value].lens,
            active ? LIGHT[value].glow : "opacity-30",
          )}
        />
        <span className={cn("text-[11px] leading-none", active ? "font-medium text-white" : "text-zinc-500")}>
          {LEAD_LABELS[value]}
        </span>
      </>
    );
    if (!editable || active) {
      return (
        <span key={value} className={className} aria-current={active ? "true" : undefined}>
          {content}
        </span>
      );
    }
    return (
      <button
        key={value}
        type="submit"
        name="status"
        value={value}
        aria-label={`${LEAD_LABELS[value]} para ${name}`}
        className={cn(className, "cursor-pointer hover:bg-white/10")}
      >
        {content}
      </button>
    );
  });

  const housing = (
    <div className="inline-flex flex-col gap-1 rounded-2xl bg-zinc-900 px-2 py-1.5" role="group" aria-label={`Estado de ${name}`}>
      {lights}
    </div>
  );

  if (!editable) return housing;

  return (
    <form action={setLeadStatus}>
      <input type="hidden" name="id" value={id} />
      {housing}
    </form>
  );
}

function LeadFields({ message }: { message: string }) {
  const details = parseLeadMessage(message);
  const rows = leadFieldRows(details);
  return (
    <>
      {rows.length ? (
        <dl className="mt-4 grid gap-x-6 gap-y-3 sm:grid-cols-2">
          {rows.map(([label, value]) => (
            <div key={label}>
              <dt className="text-[11px] font-medium uppercase tracking-wide text-zinc-400">{label}</dt>
              <dd className="text-sm text-zinc-900">{value}</dd>
            </div>
          ))}
        </dl>
      ) : null}
      {details.nota ? (
        <p className="mt-3 whitespace-pre-wrap text-sm leading-relaxed text-zinc-800">{details.nota}</p>
      ) : null}
    </>
  );
}

export default async function LeadsPage() {
  if (!site.modules.leads.enabled) notFound();
  const session = await requireSession();
  const leads = await store().listLeads();
  const editable = canWrite(session.role);

  return (
    <>
      <PageHeader
        title="Mensajes"
        description="Llegan desde el formulario de contacto. El semáforo marca nuevo, en proceso o cerrado. Eliminar sirve para limpiar los de prueba."
        actions={<ButtonLink href="/admin/leads/csv" variant="outline">Descargar CSV</ButtonLink>}
      />
      {!leads.length ? (
        <EmptyState>Todavía no hay mensajes.</EmptyState>
      ) : (
        <ul className="space-y-3">
          {leads.map((lead) => (
            <li key={lead.id} className="rounded-lg border border-zinc-200 bg-white p-4">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <p className="font-medium text-zinc-900">{lead.name}</p>
                  <p className="text-sm text-zinc-500">
                    <a className="underline-offset-2 hover:underline" href={`mailto:${lead.email}`}>{lead.email}</a>
                    {lead.phone ? ` · ${lead.phone}` : ""} · {formatWhen(lead.createdAt)}
                  </p>
                </div>
                <LeadSignal id={lead.id} name={lead.name} status={lead.status} editable={editable} />
              </div>
              <LeadFields message={lead.message} />
              {editable ? (
                <div className="mt-4 flex justify-end">
                  <DeleteLeadButton id={lead.id} name={lead.name} />
                </div>
              ) : null}
            </li>
          ))}
        </ul>
      )}
    </>
  );
}
