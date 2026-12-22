import CatalogSections from "@/components/CatalogSections";
import { getCatalog } from "@/lib/catalog";

// Loads nohar.co.in collections and their products on the server, then hands them to
// the client section that lists the products and filters them by collection.
export default async function Products() {
  const { collections, products } = await getCatalog();
  return <CatalogSections collections={collections} products={products} />;
}
