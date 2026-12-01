import { getPpeCatalog } from "@/lib/data";
import { buildMetadata } from "@/lib/seo";
import { CartPageClient } from "@/components/site/CartPageClient";

export const revalidate = 3600;

export const metadata = buildMetadata({
  title: "Your Cart — Dynatec PPE Shop",
  description: "Review your PPE cart, adjust quantities and checkout on WhatsApp. KEBS certified, 24h dispatch from Ruiru, 7-day swap, M-Pesa available.",
  path: "/cart",
});

export default async function CartPage() {
  const categories = await getPpeCatalog();
  return <CartPageClient categories={JSON.parse(JSON.stringify(categories))} />;
}
