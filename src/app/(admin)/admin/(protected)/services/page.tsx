import { prisma } from "@/lib/prisma";
import { ServicesClient } from "@/components/admin/ServicesClient";

export const dynamic = "force-dynamic";

export default async function AdminServicesPage() {
  let services: any[] = [];
  let error: string | null = null;
  try {
    services = await prisma.service.findMany({ orderBy: { sortOrder: "asc" }, include: { _count: { select: { projects: true, quotes: true } } } });
  } catch (e) {
    error = (e as Error).message;
  }
  if (error) {
    return (
      <div className="max-w-6xl space-y-4">
        <h1 className="text-xl font-semibold text-slate-900">Services</h1>
        <div className="rounded-xl border border-amber-200 bg-amber-50 p-4 text-sm text-amber-800">DB not connected: {error}</div>
      </div>
    );
  }
  return <ServicesClient initial={JSON.parse(JSON.stringify(services))} />;
}
