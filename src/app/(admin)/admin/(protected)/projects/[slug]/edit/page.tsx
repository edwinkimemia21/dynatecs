import { prisma } from "@/lib/prisma";
import { ProjectForm } from "@/components/admin/forms/ProjectForm";
import { notFound } from "next/navigation";

export const dynamic = "force-dynamic";

export default async function EditProjectPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const [project, services] = await Promise.all([
    prisma.project.findUnique({ where: { slug } }),
    prisma.service.findMany({ orderBy: { sortOrder: "asc" }, select: { id: true, title: true } }),
  ]);
  if (!project) notFound();
  return <ProjectForm initial={JSON.parse(JSON.stringify(project))} services={JSON.parse(JSON.stringify(services))} />;
}
