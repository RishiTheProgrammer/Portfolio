const siteUrl = process.env.SITE_URL;

if (!siteUrl) {
  throw new Error("SITE_URL is missing");
}

export default function sitemap() {
  return [
    {
      url: siteUrl,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 1,
    },
  ];
}