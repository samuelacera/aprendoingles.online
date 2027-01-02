import type { MetadataRoute } from "next";
import { proOpen } from "@/lib/billing";
import { PURCHASE_TERMS } from "@/lib/plans";
import { EXPERIENCES } from "@/lib/experiences";
import { getSitemapData, getBlogPosts, getAllCategorySlugs } from "@/sanity/queries";

const BASE_URL = "https://aprendoingles.online";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [coursesWithLessons, blogPosts, categories] = await Promise.all([
    getSitemapData(),
    getBlogPosts(),
    getAllCategorySlugs(),
  ]);

  const categoryPages: MetadataRoute.Sitemap = categories.map((c) => ({
    url: `${BASE_URL}/categorias/${c.slug}`,
    lastModified: new Date(),
    changeFrequency: "weekly" as const,
    priority: 0.85,
  }));

  const staticPages: MetadataRoute.Sitemap = [
    {
      url: BASE_URL,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 1,
    },
    {
      url: `${BASE_URL}/cursos`,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${BASE_URL}/test-nivel`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.9,
    },
    {
      url: `${BASE_URL}/blog`,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 0.8,
    },
  ];

  for (const path of ["/experiencias", ...EXPERIENCES.map((e) => `/experiencias/${e.slug}`)]) {
    staticPages.push({ url: `${BASE_URL}${path}`, lastModified: new Date(), changeFrequency: "monthly", priority: 0.8 });
  }

  for (const page of ["aviso-legal", "privacidad", "terminos", "cookies"]) {
    staticPages.push({ url: `${BASE_URL}/${page}`, changeFrequency: "yearly", priority: 0.2 });
  }

  if (proOpen()) {
    staticPages.push({ url: `${BASE_URL}/precios`, lastModified: new Date(), changeFrequency: "monthly", priority: 0.9 });
    staticPages.push({ url: `${BASE_URL}${PURCHASE_TERMS}`, changeFrequency: "yearly", priority: 0.2 });
  }

  const blogPages: MetadataRoute.Sitemap = blogPosts.map((p) => ({
    url: `${BASE_URL}/blog/${p.slug}`,
    lastModified: p.publishedAt ? new Date(p.publishedAt) : new Date(),
    changeFrequency: "monthly" as const,
    priority: 0.6,
  }));

  const coursePages: MetadataRoute.Sitemap = coursesWithLessons.map((c) => ({
    url: `${BASE_URL}/cursos/${c.courseSlug}`,
    lastModified: new Date(),
    changeFrequency: "monthly" as const,
    priority: 0.8,
  }));

  const lessonPages: MetadataRoute.Sitemap = coursesWithLessons.flatMap((c) =>
    c.lessonSlugs.map((lessonSlug) => ({
      url: `${BASE_URL}/cursos/${c.courseSlug}/${lessonSlug}`,
      lastModified: new Date(),
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
  );

  return [...staticPages, ...categoryPages, ...coursePages, ...lessonPages, ...blogPages];
}
