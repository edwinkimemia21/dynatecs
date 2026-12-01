import type { Metadata, Viewport } from "next";
import "./globals.css";
import { Bebas_Neue, Inter } from "next/font/google";
import { Toaster } from "sonner";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  themeColor: "#0f766e",
  colorScheme: "light",
};

const bebas = Bebas_Neue({ weight: "400", subsets: ["latin"], variable: "--font-bebas", display: "swap" });
const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://dynatecltd.com";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Dynatec Industrial Solutions — Engineering Projects, Maintenance & Safety",
    template: "%s — Dynatec Industrial Solutions",
  },
  description:
    "Kenya's trusted engineering partner for mechanical, electrical, industrial maintenance, project delivery and safety solutions across manufacturing, energy and infrastructure. NCA Category 3, EBK-licensed, KEBS-certified. 200+ installs, 10+ years, 24–72h mobilization from Ruiru.",
  keywords: [
    "Dynatec",
    "Dynatec Industrial Solutions",
    "industrial engineering Kenya",
    "mechanical engineering Kenya",
    "electrical engineering Kenya",
    "industrial maintenance Kenya",
    "PPE supplier Kenya",
    "safety equipment Kenya",
    "CCTV installation Kenya",
    "engineering projects Kenya",
    "manufacturing plant maintenance",
  ],
  authors: [{ name: "Dynatec Industrial Solutions Ltd", url: SITE_URL }],
  creator: "Dynatec Industrial Solutions Ltd",
  publisher: "Dynatec Industrial Solutions Ltd",
  formatDetection: { email: false, address: false, telephone: false },
  category: "engineering",
  classification: "Industrial Engineering",
  manifest: "/manifest.webmanifest",
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/assets/images/fav.jpg", type: "image/jpeg", sizes: "256x256" },
      { url: "/assets/images/logo.png", type: "image/png", sizes: "512x512" },
    ],
    apple: [{ url: "/assets/images/fav.jpg", sizes: "180x180", type: "image/jpeg" }],
    shortcut: "/favicon.ico",
  },
  alternates: {
    canonical: SITE_URL,
  },
  openGraph: {
    title: "Dynatec Industrial Solutions — Engineering Projects, Maintenance & Safety",
    description:
      "Kenya's trusted engineering partner for mechanical, electrical, industrial maintenance, project delivery and safety solutions. NCA 3, EBK-licensed, KEBS-certified.",
    siteName: "Dynatec Industrial Solutions Ltd",
    type: "website",
    locale: "en_KE",
    url: SITE_URL,
    images: [
      {
        url: `${SITE_URL}/assets/images/meta.jpg`,
        width: 1200,
        height: 630,
        alt: "Dynatec Industrial Solutions — Engineering Projects in Kenya",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Dynatec Industrial Solutions — Engineering Projects, Maintenance & Safety",
    description: "Mechanical, electrical, maintenance & safety solutions across Kenyan manufacturing, energy and infrastructure.",
    images: [`${SITE_URL}/assets/images/meta.jpg`],
    creator: "@dynatecindustrial",
  },
  robots: {
    index: true,
    follow: true,
    nocache: false,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  verification: {
    // add when available: google: "google-site-verification-code",
    // yandex: "yandex-verification-code",
  },
  other: {
    "msapplication-TileColor": "#0f766e",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${bebas.variable} ${inter.variable}`}>
      <body className="min-h-screen bg-white antialiased">
        <a href="#main-content" className="skip-link">
          Skip to main content
        </a>
        {children}
        <Toaster richColors position="bottom-right" />
      </body>
    </html>
  );
}
