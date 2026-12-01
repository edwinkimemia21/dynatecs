import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { requireAdmin, slugify } from "@/lib/admin-auth";
import { revalidatePath } from "next/cache";
import { sanitizeHtml } from "@/lib/sanitize";

export async function PATCH(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const { error, user } = await requireAdmin();
  if (error) return error;
  const { id } = await params;
  const body = await req.json().catch(() => ({}));
  try {
    const existing = await prisma.blogPost.findUnique({ where: { id } });
    if (!existing) return NextResponse.json({ success: false, message: "Not found" }, { status: 404 });
    const data: any = {};
    if (body.title !== undefined) data.title = String(body.title).trim();
    if (body.slug !== undefined) {
      const s = slugify(String(body.slug));
      if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(s)) return NextResponse.json({ success: false, message: "Invalid slug" }, { status: 400 });
      if (s !== existing.slug) {
        const dup = await prisma.blogPost.findUnique({ where: { slug: s } });
        if (dup) return NextResponse.json({ success: false, message: "Slug exists" }, { status: 409 });
      }
      data.slug = s;
    }
    if (body.excerpt !== undefined) data.excerpt = sanitizeHtml(String(body.excerpt));
    if (body.body !== undefined) data.body = sanitizeHtml(String(body.body));
    if (body.coverImage !== undefined) data.coverImage = body.coverImage || null;
    if (body.status !== undefined && ["DRAFT", "PUBLISHED", "ARCHIVED"].includes(body.status)) {
      data.status = body.status;
      if (body.status === "PUBLISHED" && !existing.publishedAt) data.publishedAt = new Date();
      if (body.status !== "PUBLISHED") data.publishedAt = body.publishedAt ? new Date(body.publishedAt) : existing.publishedAt;
    }
    if (body.seoTitle !== undefined) data.seoTitle = body.seoTitle ? sanitizeHtml(String(body.seoTitle)) : null;
    if (body.seoDesc !== undefined) data.seoDesc = body.seoDesc ? sanitizeHtml(String(body.seoDesc)) : null;

    const updated = await prisma.blogPost.update({ where: { id }, data });

    // tags
    if (Array.isArray(body.tagSlugs)) {
      await prisma.blogPostTag.deleteMany({ where: { postId: id } });
      for (const t of body.tagSlugs) {
        const ts = slugify(String(t));
        if (!ts) continue;
        let tag = await prisma.blogTag.findUnique({ where: { slug: ts } });
        if (!tag) tag = await prisma.blogTag.create({ data: { slug: ts, name: String(t).trim() } });
        await prisma.blogPostTag.create({ data: { postId: id, tagId: tag.id } }).catch(() => {});
      }
    }

    try { await prisma.auditLog.create({ data: { userId: user?.id, action: "UPDATE", entity: "BlogPost", entityId: id } }); } catch {}
    revalidatePath("/admin/blog");
    revalidatePath("/blog");
    revalidatePath(`/blog/${updated.slug}`);
    revalidatePath(`/blog/${existing.slug}`);
    return NextResponse.json({ success: true, data: updated });
  } catch (e) {
    return NextResponse.json({ success: false, message: (e as Error).message }, { status: 500 });
  }
}

export async function DELETE(_req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const { error, user } = await requireAdmin();
  if (error) return error;
  const { id } = await params;
  try {
    const existing = await prisma.blogPost.findUnique({ where: { id } });
    if (!existing) return NextResponse.json({ success: false, message: "Not found" }, { status: 404 });
    await prisma.blogPostTag.deleteMany({ where: { postId: id } });
    await prisma.blogPost.delete({ where: { id } });
    try { await prisma.auditLog.create({ data: { userId: user?.id, action: "DELETE", entity: "BlogPost", entityId: id } }); } catch {}
    revalidatePath("/admin/blog");
    revalidatePath("/blog");
    return NextResponse.json({ success: true });
  } catch (e) {
    return NextResponse.json({ success: false, message: (e as Error).message }, { status: 500 });
  }
}
