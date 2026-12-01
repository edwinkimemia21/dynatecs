import { NextRequest, NextResponse } from "next/server";
import { requireAdmin } from "@/lib/admin-auth";
import { revalidatePath } from "next/cache";

export async function POST(req: NextRequest) {
  const { error } = await requireAdmin();
  if (error) return error;
  const body = await req.json().catch(() => ({}));
  const path = String(body.path || body.url || "/").trim() || "/";
  try {
    revalidatePath(path, "page");
    // also try layout
    revalidatePath(path, "layout");
  } catch {}
  return NextResponse.json({ success: true, message: `Revalidated ${path}` });
}
