import { prisma } from "@/lib/prisma";
import { BlogForm } from "@/components/admin/forms/BlogForm";
import { notFound } from "next/navigation";
export const dynamic = "force-dynamic";
export default async function EditBlogPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = await prisma.blogPost.findUnique({ where: { slug }, include: { tags: { include: { tag: true } } } });
  if (!post) notFound();
  const initial = {
    id: post.id,
    slug: post.slug,
    title: post.title,
    excerpt: post.excerpt,
    body: post.body,
    coverImage: post.coverImage,
    status: post.status,
    seoTitle: post.seoTitle,
    seoDesc: post.seoDesc,
    tagSlugs: post.tags.map((t: any) => t.tag.name),
  };
  return <BlogForm initial={JSON.parse(JSON.stringify(initial))} />;
}
