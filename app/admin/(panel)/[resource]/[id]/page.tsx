import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { EditorForm } from "@/components/admin/editor-form";
import { PageHeader } from "@/components/admin/ui";
import { loadPalette } from "@/cms/palette";
import { getResource } from "@/cms/resources";
import { requireSession } from "@/cms/session";
import { store } from "@/cms/store";
import { ROLE_RANK, text } from "@/cms/text";

type Params = { resource: string; id: string };

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { resource: key, id } = await params;
  const resource = getResource(key);
  const entry = resource ? await store().getEntry(id) : null;
  return { title: text(entry?.data.title) || resource?.title || "CMS" };
}

export default async function EditResourcePage({ params }: { params: Promise<Params> }) {
  const { resource: key, id } = await params;
  const resource = getResource(key);
  if (!resource || resource.singleton) notFound();
  const entry = await store().getEntry(id);
  if (!entry || entry.type !== resource.entryType) notFound();
  const session = await requireSession();
  const canEdit = ROLE_RANK[session.role] >= ROLE_RANK[resource.writeRole];
  const palette = resource.fields.some((field) => field.type === "colors") ? await loadPalette() : [];

  return (
    <>
      <Link href={`/admin/${resource.key}`} className="mb-4 inline-flex text-sm font-medium text-zinc-600 underline-offset-2 hover:text-zinc-900 hover:underline">
        ← {resource.title}
      </Link>
      <PageHeader title={text(entry.data.title) || resource.singular} description={resource.description} />
      <EditorForm resource={resource} canEdit={canEdit} entry={entry} palette={palette} />
    </>
  );
}
