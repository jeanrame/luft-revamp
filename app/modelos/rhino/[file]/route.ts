import { readFile } from "node:fs/promises";
import path from "node:path";

const FILE = /^MC-(?:SL|BO)-SQ-S-0[1-4]\.obj$/;

export async function GET(_request: Request, { params }: { params: Promise<{ file: string }> }) {
  const { file } = await params;
  if (!FILE.test(file)) return new Response("Not found", { status: 404 });
  const body = await readFile(path.join(process.cwd(), "modelos", "rhino", file));
  return new Response(body, {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=3600",
    },
  });
}
