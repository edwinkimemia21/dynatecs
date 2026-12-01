import { prisma } from "@/lib/prisma";
import { PpeProductForm } from "@/components/admin/forms/PpeForms";
export const dynamic = "force-dynamic";
export default async function NewProductPage({ searchParams }: { searchParams: Promise<{ categoryId?: string }> }) {
  const { categoryId } = await searchParams;
  const categories = await prisma.ppeCategory.findMany({ orderBy: { sortOrder: "asc" }, select: { id: true, name: true } });
  if (categories.length === 0) {
    return <div className="max-w-4xl rounded-xl border bg-white p-6 text-sm text-slate-600">Create a category first before adding products. <a href="/admin/ppe/categories/new" className="text-brand font-semibold hover:underline">New category</a></div>;
  }
  const initial = categoryId && categories.some((c) => c.id === categoryId) ? { slug: "", name: "", description: "", image: "", badge: "", sortOrder: 0, isPublished: true, categoryId } as any : undefined;
  return <PpeProductForm initial={initial} categories={JSON.parse(JSON.stringify(categories))} />;
}
