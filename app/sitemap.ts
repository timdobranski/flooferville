import type { MetadataRoute } from "next";
import { navigation, siteUrl } from "./site";

export default function sitemap(): MetadataRoute.Sitemap {
  if (!siteUrl) return [];
  const paths = ["/", ...navigation.map(({ href }) => href)];
  return paths.map((pathname) => ({ url: new URL(pathname, siteUrl).href }));
}