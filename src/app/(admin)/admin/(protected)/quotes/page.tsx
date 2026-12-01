import { prisma } from "@/lib/prisma";
import { QuotesClient } from "@/components/admin/QuotesClient";

export const dynamic = "force-dynamic";

export default async function QuotesPage() {
  let quotes: any[] = [];
  let error: string | null = null;
  try {
    quotes = await prisma.quote.findMany({ orderBy: { createdAt: "desc" }, take: 100, include: { service: true } });
  } catch (e) {
    error = (e as Error).message;
  }
  if (error) {
    return (
      <div className="max-w-6xl space-y-4">
        <h1 className="text-xl font-semibold text-slate-900">Quotes</h1>
        <div className="rounded-xl border border-amber-200 bg-amber-50 p-4 text-sm text-amber-800">DB not connected: {error}</div>
      </div>
    );
  }
  return <QuotesClient initial={JSON.parse(JSON.stringify(quotes))} />;
}
