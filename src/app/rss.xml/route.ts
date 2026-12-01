import { prisma } from "@/lib/prisma";

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://dynatecltd.com";

export async function GET() {
  let posts: any[] = [];
  try {
    posts = await prisma.blogPost.findMany({ where: { status: "PUBLISHED" }, orderBy: { publishedAt: "desc" }, take: 20 });
  } catch {
    posts = [];
  }

  const rss = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
<channel>
  <title>Dynatec Industrial Solutions — Blog</title>
  <link>${SITE_URL}/blog</link>
  <description>Engineering insights, industrial maintenance guides, electrical safety tips, workplace safety articles and PPE recommendations from Dynatec Industrial Solutions Ltd Kenya.</description>
  <language>en-KE</language>
  <atom:link href="${SITE_URL}/rss.xml" rel="self" type="application/rss+xml" />
  ${posts
    .map(
      (p) => `
  <item>
    <title><![CDATA[${p.title}]]></title>
    <link>${SITE_URL}/blog/${p.slug}</link>
    <guid>${SITE_URL}/blog/${p.slug}</guid>
    <description><![CDATA[${p.excerpt}]]></description>
    <pubDate>${p.publishedAt ? new Date(p.publishedAt).toUTCString() : new Date().toUTCString()}</pubDate>
  </item>`
    )
    .join("")}
</channel>
</rss>`;

  return new Response(rss, {
    headers: { "Content-Type": "application/xml; charset=utf-8", "Cache-Control": "public, s-maxage=3600, stale-while-revalidate=86400" },
  });
}
