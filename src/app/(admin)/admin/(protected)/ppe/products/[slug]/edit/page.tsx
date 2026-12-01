import { prisma } from "@/lib/prisma";
import { PpeProductForm } from "@/components/admin/forms/PpeForms";
import { notFound } from "next/navigation";
export const dynamic = "force-dynamic";
export default async function EditProductPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const [product, categories] = await Promise.all([
    prisma.ppeProduct.findUnique({ where: { slug } }),
    prisma.ppeCategory.findMany({ orderBy: { sortOrder: "asc" }, select: { id: true, name: true } }),
  ]);
  if (!product) notFound();
  return <PpeProductForm initial={JSON.parse(JSON.stringify(product))} categories={JSON.parse(JSON.stringify(categories))} />;
}
