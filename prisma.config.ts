import "dotenv/config";
import { defineConfig } from "prisma/config";

// Для миграций Neon нужен прямой адрес (без пула соединений).
const url =
  process.env.DIRECT_URL ||
  process.env.DATABASE_URL ||
  "postgresql://localhost:5432/nocturne";

export default defineConfig({
  schema: "prisma/schema.prisma",
  migrations: { path: "prisma/migrations", seed: "tsx prisma/seed.ts" },
  datasource: { url },
});
