import { PrismaPg } from "@prisma/adapter-pg";
import { PrismaClient } from "@/generated/prisma/client";

const globalForDb = globalThis as unknown as { db?: PrismaClient };

/** Подключение к базе или null, если DATABASE_URL не задан. */
export function getDb(): PrismaClient | null {
  const connectionString = process.env.DATABASE_URL;
  if (!connectionString) return null;
  // Один клиент на процесс, иначе при горячей перезагрузке копятся соединения.
  globalForDb.db ??= new PrismaClient({
    adapter: new PrismaPg({ connectionString }),
  });
  return globalForDb.db;
}
