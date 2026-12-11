import type { MetadataRoute } from "next";
import { getEvents } from "@/lib/content";
import { SITE_URL } from "@/lib/site";

export const revalidate = 3600;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const events = await getEvents();
  const paths = ["", "/menu", ...events.map((event) => `/events/${event.id}`)];
  return paths.map((path) => ({
    url: `${SITE_URL}${path || "/"}`,
    alternates: {
      languages: {
        ru: `${SITE_URL}${path || "/"}?lang=ru`,
        uz: `${SITE_URL}${path || "/"}?lang=uz`,
        en: `${SITE_URL}${path || "/"}?lang=en`,
      },
    },
  }));
}
