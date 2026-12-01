import { NextRequest, NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

export async function GET(req: NextRequest) {
  const session = await auth();
  const user = (session?.user as any) || null;
  const role = user?.role || (session as any)?.user?.role;

  if (!session || !user) {
    return NextResponse.json({ success: false, message: "Unauthorized" }, { status: 401 });
  }
  if (role && !["ADMIN", "EDITOR"].includes(role)) {
    return NextResponse.json({ success: false, message: "Forbidden" }, { status: 403 });
  }

  const url = new URL(req.url);
  const page = Math.max(1, parseInt(url.searchParams.get("page") || "1", 10));
  const pageSize = Math.min(100, Math.max(1, parseInt(url.searchParams.get("pageSize") || "50", 10)));
  const q = (url.searchParams.get("q") || "").trim();

  try {
    const where: any = {
      OR: [
        { source: { contains: "lead-magnet", mode: "insensitive" } },
        { source: { contains: "lead_magnet", mode: "insensitive" } },
        { message: { contains: "OSHA Checklist", mode: "insensitive" } },
        { message: { contains: "Lead Magnet", mode: "insensitive" } },
      ],
    };
    if (q) {
      where.AND = [
        {
          OR: [
            { email: { contains: q, mode: "insensitive" } },
            { name: { contains: q, mode: "insensitive" } },
            { message: { contains: q, mode: "insensitive" } },
          ],
        },
      ];
    }

    const [leads, total] = await Promise.all([
      prisma.contactMessage.findMany({
        where,
        orderBy: { createdAt: "desc" },
        skip: (page - 1) * pageSize,
        take: pageSize,
      }),
      prisma.contactMessage.count({ where }),
    ]);

    return NextResponse.json({
      success: true,
      data: leads,
      pagination: { page, pageSize, total, totalPages: Math.ceil(total / pageSize) },
    });
  } catch (e) {
    return NextResponse.json({ success: false, message: "Failed to fetch leads", error: (e as Error).message }, { status: 500 });
  }
}
