import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  turbopack: { root: import.meta.dirname },
  // Локальная тестовая база не выдерживает много подключений сразу,
  // поэтому для E2E страницы собираются по одной.
  ...(process.env.E2E && { experimental: { cpus: 1 } }),
};

export default nextConfig;
