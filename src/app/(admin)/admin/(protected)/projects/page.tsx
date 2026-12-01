import { prisma } from "@/lib/prisma";
import { ProjectsClient } from "@/components/admin/ProjectsClient";

export const dynamic = "force-dynamic";

export default async function AdminProjectsPage() {
  let projects: any[] = [];
  let services: any[] = [];
  let error: string | null = null;
  try {
    [projects, services] = await Promise.all([
      prisma.project.findMany({ orderBy: { createdAt: "desc" }, include: { service: true } }),
      prisma.service.findMany({ orderBy: { sortOrder: "asc" }, select: { id: true, title: true, slug: true } }),
    ]);
  } catch (e) {
    error = (e as Error).message;
  }
  if (error) {
    return (
      <div className="max-w-6xl space-y-4">
        <h1 className="text-xl font-semibold text-slate-900">Projects</h1>
        <div className="rounded-xl border border-amber-200 bg-amber-50 p-4 text-sm text-amber-800">DB not connected: {error}</div>
      </div>
    );
  }
  return <ProjectsClient initial={JSON.parse(JSON.stringify(projects))} services={JSON.parse(JSON.stringify(services))} />;
}
