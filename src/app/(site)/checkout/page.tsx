import { getPpeCatalog } from "@/lib/data";
import { buildMetadata } from "@/lib/seo";
import { CheckoutClient } from "@/components/site/CheckoutClient";

export const revalidate = 3600;

export const metadata = buildMetadata({
  title: "Checkout — Dynatec PPE Shop",
  description: "Secure checkout for PPE. Review your cart, add delivery details and pay via WhatsApp with M-Pesa. KEBS certified, 24h dispatch, 7-day swap.",
  path: "/checkout",
  noIndex: true,
});

export default async function CheckoutPage() {
  const categories = await getPpeCatalog();
  return <CheckoutClient categories={JSON.parse(JSON.stringify(categories))} />;
}
