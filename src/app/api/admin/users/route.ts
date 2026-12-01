import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { requireAdmin } from "@/lib/admin-auth";
import bcrypt from "bcryptjs";
import { revalidatePath } from "next/cache";

export async function GET() {
  const { error } = await requireAdmin();
  if (error) return error;
  const users = await prisma.user.findMany({ orderBy: { createdAt: "desc" } });
  return NextResponse.json({ success: true, data: users });
}

export async function POST(req: NextRequest) {
  const { error, user } = await requireAdmin();
  if (error) return error;
  const role = (user as any).role;
  if (role !== "ADMIN") return NextResponse.json({ success: false, message: "Only ADMIN can invite users" }, { status: 403 });
  const body = await req.json().catch(() => ({}));
  const email = String(body.email || "").trim().toLowerCase();
  const name = String(body.name || "").trim();
  const password = String(body.password || "");
  const userRole = ["ADMIN", "EDITOR", "VIEWER"].includes(body.role) ? body.role : "EDITOR";
  if (!email || !password) return NextResponse.json({ success: false, message: "Email and password required" }, { status: 400 });
  if (password.length < 8) return NextResponse.json({ success: false, message: "Password must be at least 8 chars" }, { status: 400 });
  try {
    const exists = await prisma.user.findUnique({ where: { email } });
    if (exists) return NextResponse.json({ success: false, message: "Email already exists" }, { status: 409 });
    const hash = await bcrypt.hash(password, 10);
    const created = await prisma.user.create({ data: { email, name: name || null, passwordHash: hash, role: userRole } });
    try { await prisma.auditLog.create({ data: { userId: user?.id, action: "CREATE", entity: "User", entityId: created.id } }); } catch {}
    revalidatePath("/admin/users");
    return NextResponse.json({ success: true, data: { id: created.id, email: created.email, name: created.name, role: created.role } }, { status: 201 });
  } catch (e) {
    return NextResponse.json({ success: false, message: (e as Error).message }, { status: 500 });
  }
}
