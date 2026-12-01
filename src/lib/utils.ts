import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function escapeHtml(value: string): string {
  return String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

export function slugify(input: string): string {
  return input
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

export function getClientIp(headers: Headers | Record<string, string | string[] | undefined>): string {
  const h = headers instanceof Headers ? Object.fromEntries(headers.entries()) : headers;
  const xff = h["x-forwarded-for"] || h["X-Forwarded-For"];
  if (typeof xff === "string" && xff.length > 0) return xff.split(",")[0].trim();
  if (Array.isArray(xff) && xff.length > 0) return String(xff[0]).split(",")[0].trim();
  const realIp = h["x-real-ip"] || h["X-Real-Ip"];
  if (typeof realIp === "string") return realIp;
  return "unknown";
}
