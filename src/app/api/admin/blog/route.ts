import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { requireAdmin, slugify } from "@/lib/admin-auth";
import { revalidatePath } from "next/cache";
import { sanitizeHtml } from "@/lib/sanitize";

export async function GET() {
  const { error } = await requireAdmin();
  if (error) return error;
  const posts = await prisma.blogPost.findMany({ orderBy: { publishedAt: "desc" }, include: { tags: { include: { tag: true } } } });
  return NextResponse.json({ success: true, data: posts });
}

export async function POST(req: NextRequest) {
  const { error, user } = await requireAdmin();
  if (error) return error;
  const body = await req.json().catch(() => ({}));
  const title = String(body.title || "").trim();
  const slug = slugify(String(body.slug || title));
  const excerpt = String(body.excerpt || "").trim();
  const postBody = String(body.body || "").trim();
  if (!title || !slug || !excerpt || !postBody) return NextResponse.json({ success: false, message: "Title, slug, excerpt, body required" }, { status: 400 });
  if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug)) return NextResponse.json({ success: false, message: "Invalid slug" }, { status: 400 });
  try {
    const dup = await prisma.blogPost.findUnique({ where: { slug } });
    if (dup) return NextResponse.json({ success: false, message: "Slug exists" }, { status: 409 });
    const status = ["DRAFT", "PUBLISHED", "ARCHIVED"].includes(body.status) ? body.status : "DRAFT";
    const created = await prisma.blogPost.create({
      data: {
        slug,
        title,
        excerpt: sanitizeHtml(excerpt),
        body: sanitizeHtml(postBody),
        coverImage: body.coverImage || null,
        status,
        publishedAt: status === "PUBLISHED" ? new Date() : null,
        seoTitle: body.seoTitle ? sanitizeHtml(String(body.seoTitle)) : null,
        seoDesc: body.seoDesc ? sanitizeHtml(String(body.seoDesc)) : null,
        authorId: user?.id || null,
      },
    });
    // handle tags if provided
    if (Array.isArray(body.tagSlugs) && body.tagSlugs.length) {
      for (const t of body.tagSlugs) {
        const ts = slugify(String(t));
        if (!ts) continue;
        let tag = await prisma.blogTag.findUnique({ where: { slug: ts } });
        if (!tag) tag = await prisma.blogTag.create({ data: { slug: ts, name: String(t).trim() } });
        await prisma.blogPostTag.create({ data: { postId: created.id, tagId: tag.id } }).catch(() => {});
      }
    }
    try { await prisma.auditLog.create({ data: { userId: user?.id, action: "CREATE", entity: "BlogPost", entityId: created.id } }); } catch {}
    revalidatePath("/admin/blog");
    revalidatePath("/blog");
    revalidatePath(`/blog/${slug}`);
    return NextResponse.json({ success: true, data: created }, { status: 201 });
  } catch (e) {
    return NextResponse.json({ success: false, message: (e as Error).message }, { status: 500 });
  }
}
