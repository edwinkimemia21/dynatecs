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
    const existing = await prisma.ppeProduct.findUnique({ where: { id } });
    if (!existing) return NextResponse.json({ success: false, message: "Not found" }, { status: 404 });
    const data: any = {};
    if (body.name !== undefined) data.name = sanitizeHtml(String(body.name).trim());
    if (body.slug !== undefined) {
      const s = slugify(String(body.slug));
      if (s !== existing.slug) {
        const dup = await prisma.ppeProduct.findUnique({ where: { slug: s } });
        if (dup) return NextResponse.json({ success: false, message: "Slug exists" }, { status: 409 });
      }
      data.slug = s;
    }
    if (body.description !== undefined) data.description = sanitizeHtml(String(body.description));
    if (body.categoryId !== undefined) {
      const cat = await prisma.ppeCategory.findUnique({ where: { id: body.categoryId } });
      if (!cat) return NextResponse.json({ success: false, message: "Category not found" }, { status: 404 });
      data.categoryId = body.categoryId;
    }
    if (body.image !== undefined) data.image = body.image || null;
    if (body.badge !== undefined) data.badge = body.badge || null;
    if (body.sortOrder !== undefined) data.sortOrder = Number(body.sortOrder) || 0;
    if (body.isPublished !== undefined) data.isPublished = Boolean(body.isPublished);
    const updated = await prisma.ppeProduct.update({ where: { id }, data });
    try { await prisma.auditLog.create({ data: { userId: user?.id, action: "UPDATE", entity: "PpeProduct", entityId: id } }); } catch {}
    revalidatePath("/admin/ppe");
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
    await prisma.ppeProduct.delete({ where: { id } });
    try { await prisma.auditLog.create({ data: { userId: user?.id, action: "DELETE", entity: "PpeProduct", entityId: id } }); } catch {}
    revalidatePath("/admin/ppe");
    return NextResponse.json({ success: true });
  } catch (e) {
    return NextResponse.json({ success: false, message: (e as Error).message }, { status: 500 });
  }
}
