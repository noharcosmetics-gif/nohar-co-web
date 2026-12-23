import { SITE_URL } from "@/config/site";

// The site is a single page; sections (#products, #contact) are not separate URLs.
export default function sitemap() {
  return [
    {
      url: SITE_URL,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 1,
    },
  ];
}
