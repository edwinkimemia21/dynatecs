import { prisma } from "@/lib/prisma";
import { ProjectForm } from "@/components/admin/forms/ProjectForm";

export const dynamic = "force-dynamic";

export default async function NewProjectPage() {
  const services = await prisma.service.findMany({ orderBy: { sortOrder: "asc" }, select: { id: true, title: true } });
  return <ProjectForm services={JSON.parse(JSON.stringify(services))} />;
}
