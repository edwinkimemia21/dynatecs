import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { requireAdmin } from "@/lib/admin-auth";
import { revalidatePath } from "next/cache";

export async function PATCH(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const { error, user } = await requireAdmin();
  if (error) return error;
  const { id: key } = await params;
  const body = await req.json().catch(() => ({}));
  if (body.value === undefined) return NextResponse.json({ success: false, message: "Value required" }, { status: 400 });
  try {
    const existing = await prisma.setting.findUnique({ where: { key } });
    if (!existing) return NextResponse.json({ success: false, message: "Not found" }, { status: 404 });
    const updated = await prisma.setting.update({ where: { key }, data: { value: String(body.value) } });
    try { await prisma.auditLog.create({ data: { userId: user?.id, action: "UPDATE", entity: "Setting", entityId: key } }); } catch {}
    revalidatePath("/admin/settings");
    return NextResponse.json({ success: true, data: updated });
  } catch (e) {
    return NextResponse.json({ success: false, message: (e as Error).message }, { status: 500 });
  }
}

export async function DELETE(_req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const { error, user } = await requireAdmin();
  if (error) return error;
  const { id: key } = await params;
  try {
    await prisma.setting.delete({ where: { key } });
    try { await prisma.auditLog.create({ data: { userId: user?.id, action: "DELETE", entity: "Setting", entityId: key } }); } catch {}
    revalidatePath("/admin/settings");
    return NextResponse.json({ success: true });
  } catch (e) {
    return NextResponse.json({ success: false, message: (e as Error).message }, { status: 500 });
  }
}
