import { cacheLife } from "next/cache";

const SERVER_API =
  process.env.NEXT_PUBLIC_SERVER_API || "https://nohar-backend-production.up.railway.app/api/v1";
const SITE = "nohar.co.in";

async function getJson(path) {
  const response = await fetch(`${SERVER_API}${path}`, { signal: AbortSignal.timeout(15000) });
  if (!response.ok) throw new Error(`${path} returned ${response.status}`);
  const body = await response.json();
  return Array.isArray(body?.data) ? body.data : [];
}

function imageUrl(image) {
  if (typeof image === "string") return image;
  return image?.secure_url || image?.url || "";
}

function plainText(value) {
  return String(value || "").replace(/\s+/g, " ").trim();
}

function formatPrice(value) {
  if (value === null || value === undefined || value === "") return "";
  const price = Number(value);
  if (!Number.isFinite(price) || price < 0) return "";
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    minimumFractionDigits: Number.isInteger(price) ? 0 : 2,
    maximumFractionDigits: 2,
  }).format(price);
}

const idOf = (value) => String(value?._id || value || "");

// Collections the admin panel marks "nohar.co.in". The website value is checked here too,
// so an older backend that ignores ?site= can never put nohar.in items on this website.
async function getEnquiryCollections() {
  const collections = await getJson(`/collections/get-all?site=${SITE}`);
  return collections
    .filter((collection) => collection?.website === SITE && collection?.isActive !== false)
    .map((collection) => ({
      id: idOf(collection),
      name: plainText(collection.name) || "Collection",
      image: imageUrl(collection.thumbnail),
    }));
}

// Admin priority: 1 shows first, then 2, and so on; products without one go last.
// Products with the same or no priority keep the backend's newest-first order.
const priorityOf = (product) => {
  const priority = Number(product?.priority);
  return Number.isInteger(priority) && priority >= 1 ? priority : Infinity;
};

// Products added under Admin > Products > NoharCo Products. The backend sends each one
// with its collection filled in, so the product carries the collection name itself.
async function getNoharcoProducts() {
  const products = await getJson("/noharco-products/get-all");
  return [...products]
    .sort((a, b) => (priorityOf(a) === priorityOf(b) ? 0 : priorityOf(a) - priorityOf(b)))
    .filter((product) => {
      const collection = product?.collectionId;
      // Hide products whose collection was moved back to nohar.in.
      return !collection?.website || collection.website === SITE;
    })
    .map((product) => ({
      id: idOf(product),
      collectionId: idOf(product.collectionId),
      collection: plainText(product.collectionId?.name),
      title: plainText(product.title) || "Product",
      description: plainText(product.description),
      image: imageUrl(product.image),
      price: formatPrice(product.price),
    }));
}

const valueOr = (result, label) => {
  if (result.status === "fulfilled") return result.value;
  console.error(`Could not load nohar.co.in ${label}:`, result.reason);
  return [];
};

// Everything shown on nohar.co.in, refreshed every few minutes. Products do not depend
// on the collections request: if that one fails, the products still show.
export async function getCatalog() {
  "use cache";
  cacheLife("minutes");

  const [collectionsResult, productsResult] = await Promise.allSettled([
    getEnquiryCollections(),
    getNoharcoProducts(),
  ]);
  const collections = valueOr(collectionsResult, "collections");
  const products = valueOr(productsResult, "NoharCo products");

  const countById = new Map();
  for (const product of products) {
    countById.set(product.collectionId, (countById.get(product.collectionId) || 0) + 1);
  }

  return {
    collections: collections.map((collection) => ({
      ...collection,
      productCount: countById.get(collection.id) || 0,
    })),
    products,
  };
}
