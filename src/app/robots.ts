import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/site";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      // Загруженные фото должны быть видны в превью ссылок.
      allow: ["/", "/api/images/"],
      disallow: ["/admin", "/api/", "/tg", "/secret"],
    },
    sitemap: `${SITE_URL}/sitemap.xml`,
  };
}
