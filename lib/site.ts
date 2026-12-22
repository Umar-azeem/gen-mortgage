export const siteConfig = {
  name: "Generation Mortgage",
  themeColor: "#F71607",
  description: "Making homeownership a reality for generations to come.",
};

// Production domain. Set NEXT_PUBLIC_SITE_URL in Vercel when the final
// domain goes live; canonicals, sitemap and robots.txt follow it.
export const siteUrl = (
  process.env.NEXT_PUBLIC_SITE_URL || "https://gen-mortgage-gamma.vercel.app"
).replace(/\/$/, "");

/** Title, description, canonical URL and Open Graph tags for one page. */
export function pageMeta(title: string, description: string, path: string) {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      title: `${title} | ${siteConfig.name}`,
      description,
      url: path,
      siteName: siteConfig.name,
      type: "website" as const,
    },
  };
}
