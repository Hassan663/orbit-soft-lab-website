import type { MetadataRoute } from "next";
import { posts } from "@/data/posts";
import { projects, services } from "@/data/site";
import { SITE_URL } from "@/lib/seo";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticPaths = [
    "",
    "/about",
    "/services",
    "/work",
    "/process",
    "/contact",
    "/careers",
    "/blog",
    "/privacy-policy",
    "/terms-of-service",
    "/cookie-policy",
  ];
  return [
    ...staticPaths.map((p) => ({ url: `${SITE_URL}${p}`, priority: p === "" ? 1 : 0.7 })),
    ...services.map((s) => ({ url: `${SITE_URL}/services/${s.slug}`, priority: 0.6 })),
    ...projects.map((p) => ({ url: `${SITE_URL}/work/${p.slug}`, priority: 0.6 })),
    ...posts.map((p) => ({ url: `${SITE_URL}/blog/${p.slug}`, priority: 0.5 })),
  ];
}
