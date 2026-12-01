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
    const existing = await prisma.service.findUnique({ where: { id } });
    if (!existing) return NextResponse.json({ success: false, message: "Not found" }, { status: 404 });

    const data: any = {};
    if (body.title !== undefined) data.title = sanitizeHtml(String(body.title).trim());
    if (body.slug !== undefined) {
      const s = slugify(String(body.slug));
      if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(s)) return NextResponse.json({ success: false, message: "Invalid slug" }, { status: 400 });
      if (s !== existing.slug) {
        const dup = await prisma.service.findUnique({ where: { slug: s } });
        if (dup) return NextResponse.json({ success: false, message: "Slug already exists" }, { status: 409 });
      }
      data.slug = s;
    }
    if (body.summary !== undefined) data.summary = sanitizeHtml(String(body.summary));
    if (body.body !== undefined) data.body = sanitizeHtml(String(body.body));
    if (body.heroImage !== undefined) data.heroImage = body.heroImage ? String(body.heroImage) : null;
    if (body.sortOrder !== undefined) data.sortOrder = Number(body.sortOrder) || 0;
    if (body.isPublished !== undefined) data.isPublished = Boolean(body.isPublished);
    if (body.seoTitle !== undefined) data.seoTitle = body.seoTitle ? sanitizeHtml(String(body.seoTitle)) : null;
    if (body.seoDesc !== undefined) data.seoDesc = body.seoDesc ? sanitizeHtml(String(body.seoDesc)) : null;

    const updated = await prisma.service.update({ where: { id }, data });
    try {
      await prisma.auditLog.create({ data: { userId: user?.id, action: "UPDATE", entity: "Service", entityId: id, meta: body } });
    } catch {}
    revalidatePath("/admin/services");
    revalidatePath("/services");
    if (data.slug) revalidatePath(`/service/${data.slug}`);
    revalidatePath(`/service/${existing.slug}`);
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
    const existing = await prisma.service.findUnique({ where: { id } });
    if (!existing) return NextResponse.json({ success: false, message: "Not found" }, { status: 404 });
    await prisma.service.delete({ where: { id } });
    try {
      await prisma.auditLog.create({ data: { userId: user?.id, action: "DELETE", entity: "Service", entityId: id } });
    } catch {}
    revalidatePath("/admin/services");
    return NextResponse.json({ success: true });
  } catch (e) {
    return NextResponse.json({ success: false, message: (e as Error).message }, { status: 500 });
  }
}
