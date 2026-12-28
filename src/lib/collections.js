import { cacheLife } from "next/cache";
import { MAIN_STORE_URL } from "@/config/site";
import { getBlog } from "@/data/blogs";
import { collectionGuides, ownCollections } from "@/data/collections";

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

// The nohar.in collections plus this website's own, each with its blogs and their links.
// Refreshed every few minutes.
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
  const storeCollections = collections.map(({ id, name, image }) => ({
    id,
    name,
    image,
    slug: slugify(name) || id,
    blogs: (collectionGuides.find((item) => item.id === id)?.blogs || [])
      .filter((blog) => blog.publishedAt <= today)
      .map((blog) => ({ ...blog, href: `${MAIN_STORE_URL}/blogs/${blog.slug}` })),
  }));

  // Skipped if the admin panel later gets a collection with the same name.
  const extraCollections = ownCollections
    .map(({ id, name, image, blogSlugs }) => ({
      id,
      name,
      image,
      slug: slugify(name),
      blogs: blogSlugs
        .map(getBlog)
        .filter(Boolean)
        .map((blog) => ({ ...blog, href: `/blogs/${blog.slug}` })),
    }))
    .filter(({ slug }) => !storeCollections.some((collection) => collection.slug === slug));

  return [...storeCollections, ...extraCollections];
}
