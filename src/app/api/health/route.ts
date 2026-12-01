import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET() {
  let db = "unknown";
  try {
    await prisma.$queryRaw`SELECT 1`;
    db = "up";
  } catch (e) {
    db = "down";
  }
  return NextResponse.json({
    ok: db === "up",
    db,
    version: "2.0.0",
    timestamp: new Date().toISOString(),
  });
}
