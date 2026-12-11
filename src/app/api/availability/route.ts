// Какие столы заняты в выбранные дату и время.
import { getDb } from "@/lib/db";
import { bookingTimes, slotHours } from "@/lib/reservations";

export async function GET(request: Request) {
  const params = new URL(request.url).searchParams;
  const date = params.get("date") ?? "";
  const time = params.get("time") ?? "";
  if (!/^\d{4}-\d{2}-\d{2}$/.test(date) || !bookingTimes.includes(time)) {
    return Response.json({ error: "Укажите дату и время." }, { status: 400 });
  }
  const slots = await getDb()?.bookingSlot.findMany({
    where: { date, hour: { in: slotHours(time) } },
    select: { tableId: true },
    distinct: ["tableId"],
  });
  return Response.json(
    { busy: slots?.map((slot) => slot.tableId) ?? [] },
    { headers: { "cache-control": "no-store" } },
  );
}
