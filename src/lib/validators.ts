import { z } from "zod";

export const emailSchema = z
  .string()
  .email({ message: "Please enter a valid email address" })
  .min(5, { message: "Email is too short" })
  .max(255, { message: "Email is too long" })
  .toLowerCase()
  .trim();

export function validateUrl(url: string | undefined): string | null {
  if (!url || typeof url !== "string") return null;
  try {
    const parsed = new URL(url);
    if (!["http:", "https:"].includes(parsed.protocol)) return null;
    return url;
  } catch {
    return null;
  }
}

export function generateLeadId(): string {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, "0");
  const day = String(now.getDate()).padStart(2, "0");
  const hours = String(now.getHours()).padStart(2, "0");
  const minutes = String(now.getMinutes()).padStart(2, "0");
  return `SP-${year}${month}${day}-${hours}${minutes}`;
}
