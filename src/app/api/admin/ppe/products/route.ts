import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { requireAdmin, slugify } from "@/lib/admin-auth";
import { revalidatePath } from "next/cache";
import { sanitizeHtml } from "@/lib/sanitize";

export async function GET() {
  const { error } = await requireAdmin();
  if (error) return error;
  const data = await prisma.ppeProduct.findMany({ include: { category: true }, orderBy: { sortOrder: "asc" } });
  return NextResponse.json({ success: true, data });
}

export async function POST(req: NextRequest) {
  const { error, user } = await requireAdmin();
  if (error) return error;
  const body = await req.json().catch(() => ({}));
  const name = sanitizeHtml(String(body.name || "").trim());
  const slug = slugify(String(body.slug || name));
  const categoryId = String(body.categoryId || "").trim();
  if (!name || !slug || !categoryId) return NextResponse.json({ success: false, message: "Name, slug, category required" }, { status: 400 });
  try {
    const dup = await prisma.ppeProduct.findUnique({ where: { slug } });
    if (dup) return NextResponse.json({ success: false, message: "Slug exists" }, { status: 409 });
    const cat = await prisma.ppeCategory.findUnique({ where: { id: categoryId } });
    if (!cat) return NextResponse.json({ success: false, message: "Category not found" }, { status: 404 });
    const created = await prisma.ppeProduct.create({
      data: {
        slug,
        name,
        description: sanitizeHtml(String(body.description || "")),
        categoryId,
        image: body.image || null,
        badge: body.badge || null,
        sortOrder: Number(body.sortOrder) || 0,
        isPublished: body.isPublished !== false,
      },
    });
    try { await prisma.auditLog.create({ data: { userId: user?.id, action: "CREATE", entity: "PpeProduct", entityId: created.id } }); } catch {}
    revalidatePath("/admin/ppe");
    return NextResponse.json({ success: true, data: created }, { status: 201 });
  } catch (e) {
    return NextResponse.json({ success: false, message: (e as Error).message }, { status: 500 });
  }
}
