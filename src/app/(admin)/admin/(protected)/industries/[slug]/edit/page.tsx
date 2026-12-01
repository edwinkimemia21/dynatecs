import { prisma } from "@/lib/prisma";
import { IndustryForm } from "@/components/admin/forms/IndustryForm";
import { notFound } from "next/navigation";
export const dynamic = "force-dynamic";
export default async function EditIndustryPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const industry = await prisma.industry.findUnique({ where: { slug } });
  if (!industry) notFound();
  return <IndustryForm initial={JSON.parse(JSON.stringify(industry))} />;
}
