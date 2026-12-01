import { prisma } from "@/lib/prisma";
import { QuoteForm } from "@/components/admin/forms/QuoteForm";
import { notFound } from "next/navigation";
export const dynamic = "force-dynamic";
export default async function EditQuotePage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const quote = await prisma.quote.findUnique({ where: { id }, include: { service: true } });
  if (!quote) notFound();
  return <QuoteForm initial={JSON.parse(JSON.stringify(quote))} />;
}
