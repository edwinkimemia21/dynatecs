import { prisma } from "@/lib/prisma";
import { SettingsClient } from "@/components/admin/SettingsClient";

export const dynamic = "force-dynamic";

export default async function AdminSettingsPage() {
  let settings: any[] = [];
  let error: string | null = null;
  try {
    settings = await prisma.setting.findMany({ orderBy: { key: "asc" } });
  } catch (e) {
    error = (e as Error).message;
  }
  if (error) {
    return (
      <div className="max-w-6xl space-y-4">
        <h1 className="text-xl font-semibold text-slate-900">Settings</h1>
        <div className="rounded-xl border border-amber-200 bg-amber-50 p-4 text-sm text-amber-800">DB not connected: {error}</div>
      </div>
    );
  }
  return <SettingsClient initial={JSON.parse(JSON.stringify(settings))} />;
}
