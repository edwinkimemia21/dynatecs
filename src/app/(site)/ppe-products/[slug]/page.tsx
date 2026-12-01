import { notFound } from "next/navigation";
import Link from "next/link";
import { prisma } from "@/lib/prisma";
import { buildMetadata, jsonLdBreadcrumb } from "@/lib/seo";
import { PpeProductDetail } from "@/components/site/PpeProductDetail";

export const revalidate = 3600;

export async function generateStaticParams() {
  try {
    const products = await prisma.ppeProduct.findMany({ where: { isPublished: true }, select: { slug: true } });
    return products.map((p) => ({ slug: p.slug }));
  } catch {
    return [];
  }
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  try {
    const product = await prisma.ppeProduct.findUnique({ where: { slug }, include: { category: true } });
    if (!product) return {};
    return buildMetadata({
      title: `${product.name} — ${product.category.name} | Dynatec PPE Shop`,
      description: product.description.replace(/<[^>]*>/g, "").slice(0, 155),
      path: `/ppe-products/${product.slug}`,
      image: product.image || "https://dynatecltd.com/assets/images/meta.jpg",
      type: "website",
    });
  } catch {
    return {};
  }
}

export default async function PpeProductPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const product = await prisma.ppeProduct.findUnique({
    where: { slug },
    include: { category: true },
  });
  if (!product || !product.isPublished) notFound();

  const related = await prisma.ppeProduct.findMany({
    where: { categoryId: product.categoryId, isPublished: true, slug: { not: slug } },
    take: 4,
    orderBy: { sortOrder: "asc" },
    include: { category: true },
  });

  const breadcrumb = jsonLdBreadcrumb([
    { name: "Home", item: "https://dynatecltd.com/" },
    { name: "PPE Shop", item: "https://dynatecltd.com/ppe-products" },
    { name: product.category.name, item: `https://dynatecltd.com/ppe-products#${product.category.slug}` },
    { name: product.name, item: `https://dynatecltd.com/ppe-products/${product.slug}` },
  ]);

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb) }} />
      <div className="bg-slate-50 border-b">
        <div className="container py-3">
          <nav className="flex text-sm text-slate-500">
            <Link href="/" className="hover:text-brand">Home</Link><span className="mx-2">/</span>
            <Link href="/ppe-products" className="hover:text-brand">PPE Shop</Link><span className="mx-2">/</span>
            <Link href={`/ppe-products#${product.category.slug}`} className="hover:text-brand">{product.category.name}</Link><span className="mx-2">/</span>
            <span className="font-medium text-steel truncate">{product.name}</span>
          </nav>
        </div>
      </div>
      <PpeProductDetail product={JSON.parse(JSON.stringify(product))} related={JSON.parse(JSON.stringify(related))} />
    </>
  );
}
