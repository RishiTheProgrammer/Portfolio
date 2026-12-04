const siteUrl = process.env.SITE_URL;

if (!siteUrl) {
  throw new Error("SITE_URL is missing");
}

export default function robots() {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
    },
    sitemap: `${siteUrl}/sitemap.xml`,
  };
}