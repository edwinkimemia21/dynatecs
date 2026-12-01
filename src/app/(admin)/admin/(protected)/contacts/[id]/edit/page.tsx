import { prisma } from "@/lib/prisma";
import { ContactForm } from "@/components/admin/forms/ContactForm";
import { notFound } from "next/navigation";
export const dynamic = "force-dynamic";
export default async function EditContactPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const contact = await prisma.contactMessage.findUnique({ where: { id } });
  if (!contact) notFound();
  return <ContactForm initial={JSON.parse(JSON.stringify(contact))} />;
}
