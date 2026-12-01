import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Dynatec Industrial Solutions Ltd",
    short_name: "Dynatec",
    description: "Kenya's trusted engineering partner for mechanical, electrical, industrial maintenance, project delivery and safety solutions across manufacturing, energy and infrastructure.",
    start_url: "/",
    display: "standalone",
    background_color: "#ffffff",
    theme_color: "#0f766e",
    lang: "en-KE",
    dir: "ltr",
    orientation: "portrait-primary",
    categories: ["business", "engineering", "industrial"],
    shortcuts: [
      { name: "Request Quote", url: "/quote", description: "Get a fixed-price quote in 24h", icons: [{ src: "/assets/images/logo.png", sizes: "192x192", type: "image/png" }] },
      { name: "PPE Shop", url: "/ppe-products", description: "Shop 32 PPE products — WhatsApp ordering", icons: [{ src: "/assets/images/logo.png", sizes: "192x192", type: "image/png" }] },
      { name: "Contact", url: "/contact", description: "Talk to an engineer", icons: [{ src: "/assets/images/logo.png", sizes: "192x192", type: "image/png" }] },
    ],
    screenshots: [
      { src: "/assets/images/meta.jpg", sizes: "1200x630", type: "image/jpeg", form_factor: "wide", label: "Dynatec Industrial Solutions — Hero" },
    ],
    icons: [
      { src: "/favicon.ico", sizes: "any", type: "image/x-icon" },
      { src: "/assets/images/fav.jpg", sizes: "256x256", type: "image/jpeg" },
      { src: "/assets/images/logo.png", sizes: "512x512", type: "image/png", purpose: "any" },
      { src: "/assets/images/logo.png", sizes: "192x192", type: "image/png", purpose: "maskable" },
    ],
    related_applications: [],
    prefer_related_applications: false,
  };
}
