import { pages } from "../content/pages";
export default function sitemap() {
  const origin = process.env.SITE_URL;
  return origin
    ? ["", ...Object.keys(pages)].map((path) => ({ url: origin + "/" + path }))
    : [];
}
