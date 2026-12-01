import type { MetadataRoute } from "next";
import { prisma } from "@/lib/prisma";

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://dynatecltd.com";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const base: MetadataRoute.Sitemap = [
    { url: `${SITE_URL}/`, lastModified: new Date(), changeFrequency: "daily", priority: 1 },
    { url: `${SITE_URL}/about`, lastModified: new Date(), changeFrequency: "monthly", priority: 0.8 },
    { url: `${SITE_URL}/services`, lastModified: new Date(), changeFrequency: "weekly", priority: 0.9 },
    { url: `${SITE_URL}/industries`, lastModified: new Date(), changeFrequency: "monthly", priority: 0.7 },
    { url: `${SITE_URL}/projects`, lastModified: new Date(), changeFrequency: "weekly", priority: 0.8 },
    { url: `${SITE_URL}/ppe-products`, lastModified: new Date(), changeFrequency: "daily", priority: 0.9 },
    { url: `${SITE_URL}/blog`, lastModified: new Date(), changeFrequency: "daily", priority: 0.8 },
    { url: `${SITE_URL}/quote`, lastModified: new Date(), changeFrequency: "monthly", priority: 0.9 },
    { url: `${SITE_URL}/contact`, lastModified: new Date(), changeFrequency: "monthly", priority: 0.8 },
  ];

  try {
    const [services, posts, projects, industries, ppeProducts] = await Promise.all([
      prisma.service.findMany({ where: { isPublished: true }, select: { slug: true, updatedAt: true } }),
      prisma.blogPost.findMany({ where: { status: "PUBLISHED" }, select: { slug: true, updatedAt: true } }),
      prisma.project.findMany({ where: { isPublished: true }, select: { slug: true, updatedAt: true } }),
      prisma.industry.findMany({ where: { isPublished: true }, select: { slug: true, updatedAt: true } }),
      prisma.ppeProduct.findMany({ where: { isPublished: true }, select: { slug: true, updatedAt: true } }),
    ]);

    for (const s of services) {
      base.push({ url: `${SITE_URL}/service/${s.slug}`, lastModified: s.updatedAt, changeFrequency: "monthly", priority: 0.7 });
    }
    for (const p of posts) {
      base.push({ url: `${SITE_URL}/blog/${p.slug}`, lastModified: p.updatedAt, changeFrequency: "weekly", priority: 0.6 });
    }
    for (const p of projects) {
      base.push({ url: `${SITE_URL}/projects/${p.slug}`, lastModified: p.updatedAt, changeFrequency: "monthly", priority: 0.7 });
    }
    for (const ind of industries) {
      base.push({ url: `${SITE_URL}/industries/${ind.slug}`, lastModified: ind.updatedAt, changeFrequency: "monthly", priority: 0.6 });
    }
    for (const p of ppeProducts) {
      base.push({ url: `${SITE_URL}/ppe-products/${p.slug}`, lastModified: p.updatedAt, changeFrequency: "weekly", priority: 0.6 });
    }
  } catch {
    // fallback static sitemap if DB down
    const fallbackSlugs = [
      "mechanical-engineering",
      "electrical-engineering",
      "industrial-maintenance",
      "cctv-installation",
      "safety-solutions",
      "project-management",
    ];
    for (const slug of fallbackSlugs) {
      base.push({ url: `${SITE_URL}/service/${slug}`, lastModified: new Date(), changeFrequency: "monthly", priority: 0.7 });
    }
    const blogSlugs = ["blog-essential-ppe", "blog-safety-boots", "blog-preventive-maintenance", "blog-electrical-safety", "blog-workplace-safety", "blog-industrial-productivity"];
    for (const slug of blogSlugs) {
      base.push({ url: `${SITE_URL}/blog/${slug}`, lastModified: new Date(), changeFrequency: "weekly", priority: 0.6 });
    }
    const industrySlugs = ["manufacturing", "construction", "energy-utilities", "mining", "logistics-warehousing", "healthcare-commercial", "oil-gas", "government"];
    for (const slug of industrySlugs) {
      base.push({ url: `${SITE_URL}/industries/${slug}`, lastModified: new Date(), changeFrequency: "monthly", priority: 0.6 });
    }
    const projectSlugs = ["manufacturing-plant-upgrade", "power-system-installation", "industrial-maintenance-mining", "electrical-infrastructure", "safety-ppe-rollout", "cctv-surveillance-project"];
    for (const slug of projectSlugs) {
      base.push({ url: `${SITE_URL}/projects/${slug}`, lastModified: new Date(), changeFrequency: "monthly", priority: 0.7 });
    }
    const ppeSlugs = ["full-brim-hard-hat", "vented-safety-helmet", "steel-toe-work-boots", "cut-level-5-gloves", "half-mask-respirator", "class-3-hi-vis-vest", "full-body-harness", "high-nrr-earmuffs"];
    for (const slug of ppeSlugs) {
      base.push({ url: `${SITE_URL}/ppe-products/${slug}`, lastModified: new Date(), changeFrequency: "weekly", priority: 0.6 });
    }
  }

  // Sort by priority and URL for deterministic output
  return base.sort((a, b) => (b.priority as number) - (a.priority as number) || a.url.localeCompare(b.url));
}
