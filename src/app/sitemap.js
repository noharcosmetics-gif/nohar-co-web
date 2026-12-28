import { SITE_URL } from "@/config/site";
import { blogs } from "@/data/blogs";
import { getCollections } from "@/lib/collections";

// The home page is a single page; its sections (#collections, #contact) are not separate URLs.
export default async function sitemap() {
  const collections = await getCollections();
  const latestBlog = blogs.reduce((latest, blog) => (blog.updatedAt > latest ? blog.updatedAt : latest), "");

  return [
    {
      url: SITE_URL,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 1,
    },
    {
      url: `${SITE_URL}/blogs`,
      lastModified: latestBlog || undefined,
      changeFrequency: "weekly",
      priority: 0.8,
    },
    ...collections.map((collection) => ({
      url: `${SITE_URL}/collections/${collection.slug}`,
      // Blogs are listed newest first.
      lastModified: collection.blogs[0]?.publishedAt,
      changeFrequency: "weekly",
      priority: 0.7,
    })),
    ...blogs.map((blog) => ({
      url: `${SITE_URL}/blogs/${blog.slug}`,
      lastModified: blog.updatedAt,
      changeFrequency: "monthly",
      priority: 0.7,
      images: [new URL(blog.image, SITE_URL).href],
    })),
  ];
}
