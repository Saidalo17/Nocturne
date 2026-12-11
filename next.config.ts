import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  turbopack: { root: import.meta.dirname },
  experimental: {
    // Загрузка фото из админки: до 3 МБ плюс поля формы.
    serverActions: { bodySizeLimit: "4mb" },
    // Локальная тестовая база не выдерживает много подключений сразу,
    // поэтому для E2E страницы собираются по одной.
    ...(process.env.E2E && { cpus: 1 }),
  },
};

export default nextConfig;
