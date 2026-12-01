import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { requireAdmin } from "@/lib/admin-auth";
import { revalidatePath } from "next/cache";

const ALLOWED = ["NEW", "CONTACTED", "QUOTED", "WON", "LOST", "SPAM"];

export async function PATCH(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const { error, user } = await requireAdmin();
  if (error) return error;
  const { id } = await params;
  const body = await req.json().catch(() => ({}));
  try {
    const existing = await prisma.quote.findUnique({ where: { id } });
    if (!existing) return NextResponse.json({ success: false, message: "Not found" }, { status: 404 });
    const data: any = {};
    if (body.status !== undefined) {
      if (!ALLOWED.includes(body.status)) return NextResponse.json({ success: false, message: "Invalid status" }, { status: 400 });
      data.status = body.status;
    }
    if (body.name !== undefined) data.name = String(body.name).trim();
    if (body.email !== undefined) data.email = String(body.email).trim().toLowerCase();
    if (body.phone !== undefined) data.phone = body.phone ? String(body.phone) : null;
    if (body.company !== undefined) data.company = body.company ? String(body.company) : null;
    if (body.message !== undefined) data.message = String(body.message);
    if (Object.keys(data).length === 0) return NextResponse.json({ success: false, message: "No fields to update" }, { status: 400 });
    const updated = await prisma.quote.update({ where: { id }, data });
    try { await prisma.auditLog.create({ data: { userId: user?.id, action: "UPDATE", entity: "Quote", entityId: id, meta: body } }); } catch {}
    revalidatePath("/admin/quotes");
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
    await prisma.quote.delete({ where: { id } });
    try { await prisma.auditLog.create({ data: { userId: user?.id, action: "DELETE", entity: "Quote", entityId: id } }); } catch {}
    revalidatePath("/admin/quotes");
    return NextResponse.json({ success: true });
  } catch (e) {
    return NextResponse.json({ success: false, message: (e as Error).message }, { status: 500 });
  }
}

export async function GET(_req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const { error } = await requireAdmin();
  if (error) return error;
  const { id } = await params;
  const quote = await prisma.quote.findUnique({ where: { id }, include: { service: true } });
  if (!quote) return NextResponse.json({ success: false, message: "Not found" }, { status: 404 });
  return NextResponse.json({ success: true, data: quote });
}
