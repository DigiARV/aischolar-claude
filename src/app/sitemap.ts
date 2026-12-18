import type { MetadataRoute } from "next";
import { site } from "@content/site";

const routes = ["", "/master-class", "/creators", "/marketing-business", "/automation", "/bootcamp", "/about", "/faq", "/contact", "/privacy", "/terms", "/refund"];

export default function sitemap(): MetadataRoute.Sitemap {
  return routes.map((r) => ({ url: `${site.url}${r}`, changeFrequency: "weekly", priority: r === "" ? 1 : r.startsWith("/privacy") || r === "/terms" || r === "/refund" ? 0.3 : 0.8 }));
}
