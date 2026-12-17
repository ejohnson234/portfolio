export default function robots() {
  const origin = process.env.SITE_URL;
  return {
    rules: { userAgent: "*", ...(origin ? { allow: "/" } : { disallow: "/" }) },
    sitemap: origin ? origin + "/sitemap.xml" : undefined,
  };
}
