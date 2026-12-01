import { auth } from "@/lib/auth";
import { NextResponse } from "next/server";

export async function requireAdmin() {
  const session = await auth();
  if (!session?.user) {
    return { error: NextResponse.json({ success: false, message: "Unauthorized" }, { status: 401 }), session: null, user: null };
  }
  const role = (session.user as any).role || "VIEWER";
  if (!["ADMIN", "EDITOR"].includes(role)) {
    return { error: NextResponse.json({ success: false, message: "Forbidden" }, { status: 403 }), session: null, user: null };
  }
  return { error: null, session, user: session.user as any, role };
}

export async function requireEditor() {
  return requireAdmin();
}

export function slugify(input: string) {
  return input.toLowerCase().trim().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
}
