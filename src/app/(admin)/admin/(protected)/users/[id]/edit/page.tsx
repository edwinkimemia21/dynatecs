import { prisma } from "@/lib/prisma";
import { UserForm } from "@/components/admin/forms/UserForm";
import { notFound } from "next/navigation";
export const dynamic = "force-dynamic";
export default async function EditUserPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const user = await prisma.user.findUnique({ where: { id } });
  if (!user) notFound();
  return <UserForm initial={JSON.parse(JSON.stringify(user))} />;
}
