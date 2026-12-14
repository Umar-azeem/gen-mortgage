import type { MetadataRoute } from "next";
import { loanPrograms } from "@/app/data/loanPrograms";
import { siteUrl } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    "",
    "/about",
    "/contact",
    "/apply",
    "/privacy-policy",
    "/loan-programs",
    ...loanPrograms.map((p) => `/loan-programs/${p.slug}`),
  ];
  return paths.map((path) => ({ url: `${siteUrl}${path}`, lastModified: new Date() }));
}
