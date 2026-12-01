import { prisma } from "@/lib/prisma";
import { PpeClient } from "@/components/admin/PpeClient";

export const dynamic = "force-dynamic";

export default async function AdminPpePage() {
  let cats: any[] = [];
  let error: string | null = null;
  try {
    cats = await prisma.ppeCategory.findMany({ include: { products: true, _count: { select: { products: true } } }, orderBy: { sortOrder: "asc" } });
  } catch (e) {
    error = (e as Error).message;
  }
  if (error) {
    return (
      <div className="max-w-6xl space-y-4">
        <h1 className="text-xl font-semibold text-slate-900">PPE Catalog</h1>
        <div className="rounded-xl border border-amber-200 bg-amber-50 p-4 text-sm text-amber-800">DB not connected: {error}</div>
      </div>
    );
  }
  return <PpeClient initial={JSON.parse(JSON.stringify(cats))} />;
}
