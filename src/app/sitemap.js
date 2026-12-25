import { SITE_URL } from "@/config/site";
import { blogs } from "@/data/blogs";

// The home page is a single page; its sections (#products, #contact) are not separate URLs.
export default function sitemap() {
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
    ...blogs.map((blog) => ({
      url: `${SITE_URL}/blogs/${blog.slug}`,
      lastModified: blog.updatedAt,
      changeFrequency: "monthly",
      priority: 0.7,
      images: [blog.image],
    })),
  ];
}
