import { prisma } from "@/lib/prisma";
import { BlogClient } from "@/components/admin/BlogClient";

export const dynamic = "force-dynamic";

export default async function AdminBlogPage() {
  let posts: any[] = [];
  let error: string | null = null;
  try {
    posts = await prisma.blogPost.findMany({ orderBy: { publishedAt: "desc" }, include: { tags: { include: { tag: true } } } });
  } catch (e) {
    error = (e as Error).message;
  }
  if (error) {
    return (
      <div className="max-w-6xl space-y-4">
        <h1 className="text-xl font-semibold text-slate-900">Blog</h1>
        <div className="rounded-xl border border-amber-200 bg-amber-50 p-4 text-sm text-amber-800">DB not connected: {error}</div>
      </div>
    );
  }
  return <BlogClient initial={JSON.parse(JSON.stringify(posts))} />;
}
