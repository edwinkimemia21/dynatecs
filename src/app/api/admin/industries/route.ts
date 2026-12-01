import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { requireAdmin, slugify } from "@/lib/admin-auth";
import { revalidatePath } from "next/cache";
import { sanitizeHtml } from "@/lib/sanitize";

export async function GET() {
  const { error } = await requireAdmin();
  if (error) return error;
  const data = await prisma.industry.findMany({ orderBy: { sortOrder: "asc" } });
  return NextResponse.json({ success: true, data });
}

export async function POST(req: NextRequest) {
  const { error, user } = await requireAdmin();
  if (error) return error;
  const body = await req.json().catch(() => ({}));
  const name = sanitizeHtml(String(body.name || "").trim());
  const slug = slugify(String(body.slug || name));
  if (!name || !slug) return NextResponse.json({ success: false, message: "Name required" }, { status: 400 });
  try {
    const dup = await prisma.industry.findUnique({ where: { slug } });
    if (dup) return NextResponse.json({ success: false, message: "Slug exists" }, { status: 409 });
    const created = await prisma.industry.create({
      data: {
        slug,
        name,
        description: body.description ? sanitizeHtml(String(body.description)) : null,
        image: body.image || null,
        sortOrder: Number(body.sortOrder) || 0,
        isPublished: body.isPublished !== false,
      },
    });
    try { await prisma.auditLog.create({ data: { userId: user?.id, action: "CREATE", entity: "Industry", entityId: created.id } }); } catch {}
    revalidatePath("/admin/industries");
    revalidatePath("/industries");
    return NextResponse.json({ success: true, data: created }, { status: 201 });
  } catch (e) {
    return NextResponse.json({ success: false, message: (e as Error).message }, { status: 500 });
  }
}
