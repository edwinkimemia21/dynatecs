import { prisma } from "@/lib/prisma";
import { ServiceForm } from "@/components/admin/forms/ServiceForm";
import { notFound } from "next/navigation";

export const dynamic = "force-dynamic";

export default async function EditServicePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const service = await prisma.service.findUnique({ where: { slug } });
  if (!service) notFound();
  return <ServiceForm initial={JSON.parse(JSON.stringify(service))} />;
}
