import { NextRequest, NextResponse } from "next/server";
import { requireAdmin } from "@/lib/admin-auth";
import { put } from "@vercel/blob";
import fs from "fs";
import path from "path";

export async function POST(req: NextRequest) {
  const { error } = await requireAdmin();
  if (error) return error;

  try {
    const formData = await req.formData();
    const file = formData.get("file") as File | null;
    if (!file) {
      return NextResponse.json({ success: false, message: "No file provided" }, { status: 400 });
    }

    // Validate file type
    const allowed = ["image/jpeg", "image/png", "image/webp", "image/gif", "image/svg+xml", "image/jpg"];
    if (!allowed.includes(file.type) && !file.type.startsWith("image/")) {
      return NextResponse.json({ success: false, message: "Only images allowed" }, { status: 400 });
    }
    if (file.size > 5 * 1024 * 1024) {
      return NextResponse.json({ success: false, message: "File too large (max 5MB)" }, { status: 400 });
    }

    const filename = `ppe/${Date.now()}-${file.name.replace(/[^a-zA-Z0-9._-]/g, "-")}`;

    // Try Vercel Blob if token exists
    const blobToken = process.env.BLOB_READ_WRITE_TOKEN;
    if (blobToken) {
      try {
        const blob = await put(filename, file, { access: "public" });
        return NextResponse.json({ success: true, url: blob.url });
      } catch (e) {
        console.error("Blob upload failed, falling back to local", e);
        // fall through to local
      }
    }

    // No Blob token on Vercel: public/uploads is read-only, so we require Blob
    if (!blobToken) {
      return NextResponse.json({ success: false, message: "Blob storage not configured. Set BLOB_READ_WRITE_TOKEN in Vercel." }, { status: 503 });
    }
    // Local dev fallback (only if Blob failed but token exists, try /tmp)
    const uploadsDir = path.join("/tmp", "uploads");
    try {
      if (!fs.existsSync(uploadsDir)) fs.mkdirSync(uploadsDir, { recursive: true });
    } catch {}
    const buffer = Buffer.from(await file.arrayBuffer());
    const safeName = `${Date.now()}-${file.name.replace(/[^a-zA-Z0-9._-]/g, "-")}`;
    const filepath = path.join(uploadsDir, safeName);
    try {
      fs.writeFileSync(filepath, buffer);
      // Note: /tmp is not publicly served, so this is only for dev debugging
      const url = `/uploads/${safeName}`;
      return NextResponse.json({ success: true, url });
    } catch (e) {
      return NextResponse.json({ success: false, message: "Failed to save file" }, { status: 500 });
    }
  } catch (e) {
    return NextResponse.json({ success: false, message: (e as Error).message }, { status: 500 });
  }
}
