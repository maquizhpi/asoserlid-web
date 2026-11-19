import type { MetadataRoute } from "next";
import { servicePages, servicePath } from "@/data/servicePages";
import { getPublishedPosts } from "@/lib/blogStore";
import { absoluteUrl } from "@/lib/site";

// Se regenera cada hora para incluir artículos nuevos del blog.
export const revalidate = 3600;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const staticEntries: MetadataRoute.Sitemap = [
    { url: absoluteUrl("/"), changeFrequency: "weekly", priority: 1 },
    ...servicePages.map((page) => ({
      url: absoluteUrl(servicePath(page.slug)),
      changeFrequency: "monthly" as const,
      priority: 0.9,
    })),
    { url: absoluteUrl("/blog"), changeFrequency: "weekly", priority: 0.6 },
    { url: absoluteUrl("/politica-privacidad"), changeFrequency: "yearly", priority: 0.2 },
    { url: absoluteUrl("/proteccion-datos-personales"), changeFrequency: "yearly", priority: 0.2 },
  ];

  let postEntries: MetadataRoute.Sitemap = [];
  try {
    const posts = await getPublishedPosts();
    postEntries = posts.map((post) => {
      const lastModified = new Date(post.date);
      return {
        url: absoluteUrl(`/blog/${encodeURIComponent(post.slug)}`),
        ...(Number.isNaN(lastModified.getTime()) ? {} : { lastModified }),
        changeFrequency: "monthly" as const,
        priority: 0.5,
      };
    });
  } catch {
    // Si la base de datos no está disponible, se publica el sitemap sin artículos.
  }

  return [...staticEntries, ...postEntries];
}
