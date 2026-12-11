// Адрес сайта для поисковиков и превью ссылок.
const vercelHost = process.env.VERCEL_PROJECT_PRODUCTION_URL;

export const SITE_URL =
  process.env.SITE_URL ??
  (vercelHost
    ? `https://${vercelHost}`
    : "https://nocturne-beta-six.vercel.app");
