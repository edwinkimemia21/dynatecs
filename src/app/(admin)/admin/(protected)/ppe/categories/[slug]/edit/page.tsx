import { prisma } from "@/lib/prisma";
import { PpeCategoryForm } from "@/components/admin/forms/PpeForms";
import { notFound } from "next/navigation";
export const dynamic = "force-dynamic";
export default async function EditCategoryPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const cat = await prisma.ppeCategory.findUnique({ where: { slug } });
  if (!cat) notFound();
  return <PpeCategoryForm initial={JSON.parse(JSON.stringify(cat))} />;
}
