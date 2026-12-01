import { prisma } from "@/lib/prisma";
import { IndustriesClient } from "@/components/admin/IndustriesClient";

export const dynamic = "force-dynamic";

export default async function AdminIndustriesPage() {
  let industries: any[] = [];
  let error: string | null = null;
  try {
    industries = await prisma.industry.findMany({ orderBy: { sortOrder: "asc" } });
  } catch (e) {
    error = (e as Error).message;
  }
  if (error) {
    return (
      <div className="max-w-6xl space-y-4">
        <h1 className="text-xl font-semibold text-slate-900">Industries</h1>
        <div className="rounded-xl border border-amber-200 bg-amber-50 p-4 text-sm text-amber-800">DB not connected: {error}</div>
      </div>
    );
  }
  return <IndustriesClient initial={JSON.parse(JSON.stringify(industries))} />;
}
