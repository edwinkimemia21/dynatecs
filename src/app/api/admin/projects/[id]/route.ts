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
    const existing = await prisma.project.findUnique({ where: { id } });
    if (!existing) return NextResponse.json({ success: false, message: "Not found" }, { status: 404 });
    const data: any = {};
    if (body.title !== undefined) data.title = sanitizeHtml(String(body.title).trim());
    if (body.slug !== undefined) {
      const s = slugify(String(body.slug));
      if (s !== existing.slug) {
        const dup = await prisma.project.findUnique({ where: { slug: s } });
        if (dup) return NextResponse.json({ success: false, message: "Slug exists" }, { status: 409 });
      }
      data.slug = s;
    }
    if (body.summary !== undefined) data.summary = sanitizeHtml(String(body.summary));
    if (body.body !== undefined) data.body = body.body ? sanitizeHtml(String(body.body)) : null;
    if (body.serviceId !== undefined) data.serviceId = body.serviceId || null;
    if (body.image !== undefined) data.image = body.image || null;
    if (body.location !== undefined) data.location = body.location || null;
    if (body.isFeatured !== undefined) data.isFeatured = Boolean(body.isFeatured);
    if (body.isPublished !== undefined) data.isPublished = Boolean(body.isPublished);
    if (body.seoTitle !== undefined) data.seoTitle = body.seoTitle || null;
    if (body.seoDesc !== undefined) data.seoDesc = body.seoDesc || null;
    const updated = await prisma.project.update({ where: { id }, data });
    try { await prisma.auditLog.create({ data: { userId: user?.id, action: "UPDATE", entity: "Project", entityId: id } }); } catch {}
    revalidatePath("/admin/projects");
    revalidatePath("/projects");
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
    await prisma.project.delete({ where: { id } });
    try { await prisma.auditLog.create({ data: { userId: user?.id, action: "DELETE", entity: "Project", entityId: id } }); } catch {}
    revalidatePath("/admin/projects");
    return NextResponse.json({ success: true });
  } catch (e) {
    return NextResponse.json({ success: false, message: (e as Error).message }, { status: 500 });
  }
}
