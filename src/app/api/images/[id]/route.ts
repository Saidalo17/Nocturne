import { getDb } from "@/lib/db";

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ id: string }> },
) {
  const id = Number((await params).id);
  const image =
    Number.isInteger(id) && id > 0 && id < 2 ** 31
      ? await getDb()?.image.findUnique({ where: { id } })
      : null;
  if (!image) return new Response(null, { status: 404 });
  return new Response(new Uint8Array(image.data), {
    headers: {
      "content-type": image.type,
      "x-content-type-options": "nosniff",
      // Номер фото никогда не переиспользуется.
      "cache-control": "public, max-age=31536000, immutable",
    },
  });
}
