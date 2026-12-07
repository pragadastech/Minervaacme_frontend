import { API_URL } from "@/lib/api/client";

export default async function sitemap() {
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3001";
  const now = new Date();

  try {
    await fetch(`${API_URL}/public/website`, { next: { revalidate: 3600 } });
  } catch {
    // still return static routes
  }

  return [
    { url: baseUrl, lastModified: now, changeFrequency: "weekly", priority: 1 },
  ];
}
