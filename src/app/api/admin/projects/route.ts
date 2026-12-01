import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { requireAdmin, slugify } from "@/lib/admin-auth";
import { revalidatePath } from "next/cache";
import { sanitizeHtml } from "@/lib/sanitize";

export async function GET() {
  const { error } = await requireAdmin();
  if (error) return error;
  const projects = await prisma.project.findMany({ orderBy: { createdAt: "desc" }, include: { service: true } });
  return NextResponse.json({ success: true, data: projects });
}

export async function POST(req: NextRequest) {
  const { error, user } = await requireAdmin();
  if (error) return error;
  const body = await req.json().catch(() => ({}));
  const title = sanitizeHtml(String(body.title || "").trim());
  const slug = slugify(String(body.slug || title));
  const summary = sanitizeHtml(String(body.summary || "").trim());
  if (!title || !slug || !summary) return NextResponse.json({ success: false, message: "Title, slug, summary required" }, { status: 400 });
  try {
    const exists = await prisma.project.findUnique({ where: { slug } });
    if (exists) return NextResponse.json({ success: false, message: "Slug exists" }, { status: 409 });
    const created = await prisma.project.create({
      data: {
        slug,
        title,
        summary,
        body: body.body ? sanitizeHtml(String(body.body)) : null,
        serviceId: body.serviceId || null,
        image: body.image || null,
        location: body.location || null,
        isFeatured: Boolean(body.isFeatured),
        isPublished: body.isPublished !== false,
        seoTitle: body.seoTitle ? sanitizeHtml(String(body.seoTitle)) : null,
        seoDesc: body.seoDesc ? sanitizeHtml(String(body.seoDesc)) : null,
      },
    });
    try { await prisma.auditLog.create({ data: { userId: user?.id, action: "CREATE", entity: "Project", entityId: created.id } }); } catch {}
    revalidatePath("/admin/projects");
    revalidatePath("/projects");
    return NextResponse.json({ success: true, data: created }, { status: 201 });
  } catch (e) {
    return NextResponse.json({ success: false, message: (e as Error).message }, { status: 500 });
  }
}
