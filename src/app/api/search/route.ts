import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET(req: NextRequest) {
  const q = req.nextUrl.searchParams.get("q")?.trim() || "";
  if (!q || q.length < 2) return NextResponse.json({ success: true, data: [] });

  const term = q.toLowerCase();

  try {
    const [services, projects, posts, ppe] = await Promise.all([
      prisma.service.findMany({ where: { isPublished: true, title: { contains: term, mode: "insensitive" } }, take: 5 }),
      prisma.project.findMany({ where: { isPublished: true, title: { contains: term, mode: "insensitive" } }, take: 5 }),
      prisma.blogPost.findMany({ where: { status: "PUBLISHED", title: { contains: term, mode: "insensitive" } }, take: 5 }),
      prisma.ppeProduct.findMany({ where: { isPublished: true, name: { contains: term, mode: "insensitive" } }, take: 5 }),
    ]);

    const results = [
      ...services.map((s) => ({ type: "service", title: s.title, slug: s.slug, href: `/service/${s.slug}`, excerpt: s.summary })),
      ...projects.map((p) => ({ type: "project", title: p.title, slug: p.slug, href: `/projects#${p.slug}`, excerpt: p.summary })),
      ...posts.map((p) => ({ type: "blog", title: p.title, slug: p.slug, href: `/blog/${p.slug}`, excerpt: p.excerpt })),
      ...ppe.map((p) => ({ type: "ppe", title: p.name, slug: p.slug, href: `/ppe-products#${p.slug}`, excerpt: p.description.slice(0, 100) })),
    ];

    return NextResponse.json({ success: true, data: results.slice(0, 10) });
  } catch {
    return NextResponse.json({ success: true, data: [] });
  }
}
