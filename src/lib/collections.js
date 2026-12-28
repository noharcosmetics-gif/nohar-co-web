import { cacheLife } from "next/cache";
import { collectionGuides } from "@/data/collections";

const SERVER_API =
  process.env.NEXT_PUBLIC_SERVER_API || "https://nohar-backend-production.up.railway.app/api/v1";

// Same rule as nohar.in, so a collection has the same slug on both websites.
function slugify(name) {
  return String(name || "")
    .toLowerCase()
    .replace(/&/g, " and ")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

async function loadCollections() {
  const response = await fetch(`${SERVER_API}/collections/get-all`, { signal: AbortSignal.timeout(8000) });
  if (!response.ok) throw new Error(`Collections returned ${response.status}`);
  const body = await response.json();
  if (!Array.isArray(body?.data) || !body.data.length) throw new Error("No collections returned");
  return body.data
    .filter((collection) => collection?.isActive !== false)
    .map((collection) => ({
      id: String(collection._id),
      name: String(collection.name || "Collection").trim(),
      image: collection.thumbnail?.url || "",
    }));
}

// The collections shown on nohar.in, each with its blogs, refreshed every few minutes.
export async function getCollections() {
  "use cache";
  cacheLife("minutes");

  let collections = collectionGuides;
  try {
    collections = await loadCollections();
  } catch (error) {
    console.error("Could not load collections, using the saved list:", error);
  }

  const today = new Date().toLocaleDateString("en-CA", { timeZone: "Asia/Kolkata" });
  return collections.map(({ id, name, image }) => ({
    id,
    name,
    image,
    slug: slugify(name) || id,
    blogs: (collectionGuides.find((item) => item.id === id)?.blogs || []).filter(
      (blog) => blog.publishedAt <= today,
    ),
  }));
}
