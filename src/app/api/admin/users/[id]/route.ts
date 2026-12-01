import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { requireAdmin } from "@/lib/admin-auth";
import bcrypt from "bcryptjs";
import { revalidatePath } from "next/cache";

export async function PATCH(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const { error, user } = await requireAdmin();
  if (error) return error;
  const { id } = await params;
  const body = await req.json().catch(() => ({}));
  const isAdmin = (user as any).role === "ADMIN";
  const isSelf = (user as any).id === id;
  try {
    const existing = await prisma.user.findUnique({ where: { id } });
    if (!existing) return NextResponse.json({ success: false, message: "Not found" }, { status: 404 });
    const data: any = {};
    if (body.name !== undefined) data.name = body.name ? String(body.name).trim() : null;
    if (body.email !== undefined) {
      const em = String(body.email).trim().toLowerCase();
      if (em !== existing.email) {
        const dup = await prisma.user.findUnique({ where: { email: em } });
        if (dup) return NextResponse.json({ success: false, message: "Email exists" }, { status: 409 });
        data.email = em;
      }
    }
    if (body.role !== undefined) {
      if (!isAdmin) return NextResponse.json({ success: false, message: "Only ADMIN can change roles" }, { status: 403 });
      if (!["ADMIN", "EDITOR", "VIEWER"].includes(body.role)) return NextResponse.json({ success: false, message: "Invalid role" }, { status: 400 });
      // prevent demoting last admin
      if (existing.role === "ADMIN" && body.role !== "ADMIN") {
        const adminCount = await prisma.user.count({ where: { role: "ADMIN" } });
        if (adminCount <= 1) return NextResponse.json({ success: false, message: "Cannot demote last ADMIN" }, { status: 400 });
      }
      data.role = body.role;
    }
    if (body.password) {
      if (!isAdmin && !isSelf) return NextResponse.json({ success: false, message: "Only ADMIN or self can reset password" }, { status: 403 });
      if (String(body.password).length < 8) return NextResponse.json({ success: false, message: "Password too short" }, { status: 400 });
      data.passwordHash = await bcrypt.hash(String(body.password), 10);
    }
    if (Object.keys(data).length === 0) return NextResponse.json({ success: false, message: "No fields" }, { status: 400 });
    const updated = await prisma.user.update({ where: { id }, data });
    try { await prisma.auditLog.create({ data: { userId: user?.id, action: "UPDATE", entity: "User", entityId: id } }); } catch {}
    revalidatePath("/admin/users");
    return NextResponse.json({ success: true, data: { id: updated.id, email: updated.email, name: updated.name, role: updated.role } });
  } catch (e) {
    return NextResponse.json({ success: false, message: (e as Error).message }, { status: 500 });
  }
}

export async function DELETE(_req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const { error, user } = await requireAdmin();
  if (error) return error;
  const { id } = await params;
  if ((user as any).role !== "ADMIN") return NextResponse.json({ success: false, message: "Only ADMIN can delete users" }, { status: 403 });
  if ((user as any).id === id) return NextResponse.json({ success: false, message: "Cannot delete yourself" }, { status: 400 });
  try {
    const existing = await prisma.user.findUnique({ where: { id } });
    if (!existing) return NextResponse.json({ success: false, message: "Not found" }, { status: 404 });
    if (existing.role === "ADMIN") {
      const adminCount = await prisma.user.count({ where: { role: "ADMIN" } });
      if (adminCount <= 1) return NextResponse.json({ success: false, message: "Cannot delete last ADMIN" }, { status: 400 });
    }
    await prisma.user.delete({ where: { id } });
    try { await prisma.auditLog.create({ data: { userId: user?.id, action: "DELETE", entity: "User", entityId: id } }); } catch {}
    revalidatePath("/admin/users");
    return NextResponse.json({ success: true });
  } catch (e) {
    return NextResponse.json({ success: false, message: (e as Error).message }, { status: 500 });
  }
}
