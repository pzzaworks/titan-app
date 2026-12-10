import type { MetadataRoute } from "next";
import { latestModifiedOf } from "@/lib/lastmod";
import { seoConfig, sitemapRoutes } from "@/lib/seo";

// Each URL's lastmod is the latest real modification date of the files that
// render its content. Dates come from the committed lastmod manifest (see
// `src/lib/lastmod.ts`) because the Docker build has no git history; a URL
// without a known date carries no lastmod instead of a build-time stamp.
export default function sitemap(): MetadataRoute.Sitemap {
  return sitemapRoutes.map((route) => {
    const lastModified = latestModifiedOf(route.sourceFiles);

    return {
      url: route.path === "/" ? seoConfig.siteUrl : `${seoConfig.siteUrl}${route.path}`,
      ...(lastModified ? { lastModified } : {}),
      changeFrequency: route.changeFrequency,
      priority: route.priority,
    };
  });
}
