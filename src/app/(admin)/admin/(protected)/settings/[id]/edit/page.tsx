import { prisma } from "@/lib/prisma";
import { SettingForm } from "@/components/admin/forms/SettingForm";
import { notFound } from "next/navigation";
export const dynamic = "force-dynamic";
export default async function EditSettingPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const key = decodeURIComponent(id);
  const setting = await prisma.setting.findUnique({ where: { key } });
  if (!setting) notFound();
  return <SettingForm initial={JSON.parse(JSON.stringify(setting))} />;
}
