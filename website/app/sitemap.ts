import type { MetadataRoute } from "next";
export default function sitemap(): MetadataRoute.Sitemap {
 const base = "https://mehrnush.tvkli";
 const routes = ["", "/courses", "/services", "/about", "/blog", "/placement", "/contact"];
 return routes.map(route => ({ url: base + route, lastModified: new Date(), changeFrequency: route === "" ? "weekly" : "monthly", priority: route === "" ? 1 : 0.7 }));
}