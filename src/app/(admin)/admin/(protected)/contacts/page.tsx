import { prisma } from "@/lib/prisma";
import { ContactsClient } from "@/components/admin/ContactsClient";

export const dynamic = "force-dynamic";

export default async function ContactsPage() {
  let contacts: any[] = [];
  let error: string | null = null;
  try {
    contacts = await prisma.contactMessage.findMany({ orderBy: { createdAt: "desc" }, take: 100 });
  } catch (e) {
    error = (e as Error).message;
  }
  if (error) {
    return (
      <div className="max-w-6xl space-y-4">
        <h1 className="text-xl font-semibold text-slate-900">Contacts</h1>
        <div className="rounded-xl border border-amber-200 bg-amber-50 p-4 text-sm text-amber-800">DB not connected: {error}</div>
      </div>
    );
  }
  return <ContactsClient initial={JSON.parse(JSON.stringify(contacts))} />;
}
