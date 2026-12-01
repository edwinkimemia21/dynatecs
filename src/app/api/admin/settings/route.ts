import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { requireAdmin } from "@/lib/admin-auth";
import { revalidatePath } from "next/cache";

export async function GET() {
  const { error } = await requireAdmin();
  if (error) return error;
  const settings = await prisma.setting.findMany({ orderBy: { key: "asc" } });
  return NextResponse.json({ success: true, data: settings });
}

export async function POST(req: NextRequest) {
  const { error, user } = await requireAdmin();
  if (error) return error;
  const body = await req.json().catch(() => ({}));
  const key = String(body.key || "").trim();
  const value = String(body.value ?? "").trim();
  if (!key) return NextResponse.json({ success: false, message: "Key required" }, { status: 400 });
  if (!/^[a-z0-9._-]+$/.test(key)) return NextResponse.json({ success: false, message: "Invalid key format" }, { status: 400 });
  try {
    const upserted = await prisma.setting.upsert({ where: { key }, update: { value }, create: { key, value } });
    try { await prisma.auditLog.create({ data: { userId: user?.id, action: "UPSERT", entity: "Setting", entityId: key } }); } catch {}
    revalidatePath("/admin/settings");
    return NextResponse.json({ success: true, data: upserted }, { status: 201 });
  } catch (e) {
    return NextResponse.json({ success: false, message: (e as Error).message }, { status: 500 });
  }
}
