import type { MetadataRoute } from "next";

import { getPublicBusinessSlugs } from "../lib/public-business-server";

const siteUrl = "https://yerelsiparis.com";

export const dynamic = "force-dynamic";
export const fetchCache = "force-no-store";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const publicBusinessSlugs = await getPublicBusinessSlugs();

  return [
    { url: `${siteUrl}/` },
    { url: `${siteUrl}/gizlilik` },
    ...publicBusinessSlugs.map((slug) => ({
      url: `${siteUrl}/isletme/${encodeURIComponent(slug)}`,
    })),
  ];
}
