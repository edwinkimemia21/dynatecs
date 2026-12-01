import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { requireAdmin, slugify } from "@/lib/admin-auth";
import { revalidatePath } from "next/cache";
import { sanitizeHtml } from "@/lib/sanitize";

export async function GET() {
  const { error } = await requireAdmin();
  if (error) return error;
  try {
    const services = await prisma.service.findMany({ orderBy: { sortOrder: "asc" } });
    return NextResponse.json({ success: true, data: services });
  } catch (e) {
    return NextResponse.json({ success: false, message: (e as Error).message }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  const { error, user } = await requireAdmin();
  if (error) return error;
  const body = await req.json().catch(() => ({}));
  const title = String(body.title || "").trim();
  const slug = slugify(String(body.slug || title));
  const summary = String(body.summary || "").trim();
  const bodyText = String(body.body || body.summary || "").trim();
  if (!title || !slug || !summary) {
    return NextResponse.json({ success: false, message: "Title, slug and summary are required" }, { status: 400 });
  }
  if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug)) {
    return NextResponse.json({ success: false, message: "Invalid slug format" }, { status: 400 });
  }
  try {
    const exists = await prisma.service.findUnique({ where: { slug } });
    if (exists) return NextResponse.json({ success: false, message: "Slug already exists" }, { status: 409 });
    const created = await prisma.service.create({
      data: {
        slug,
        title: sanitizeHtml(title),
        summary: sanitizeHtml(summary),
        body: sanitizeHtml(bodyText),
        heroImage: body.heroImage || null,
        sortOrder: Number(body.sortOrder) || 0,
        isPublished: body.isPublished !== false,
        seoTitle: body.seoTitle ? sanitizeHtml(String(body.seoTitle)) : null,
        seoDesc: body.seoDesc ? sanitizeHtml(String(body.seoDesc)) : null,
      },
    });
    try {
      await prisma.auditLog.create({
        data: { userId: user?.id, action: "CREATE", entity: "Service", entityId: created.id, meta: { slug } },
      });
    } catch {}
    revalidatePath("/admin/services");
    revalidatePath("/services");
    revalidatePath(`/service/${slug}`);
    return NextResponse.json({ success: true, data: created }, { status: 201 });
  } catch (e) {
    return NextResponse.json({ success: false, message: (e as Error).message }, { status: 500 });
  }
}
