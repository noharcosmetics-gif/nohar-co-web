import Image from "next/image";
import Link from "next/link";
import { ArrowRight, CalendarDays, Clock } from "lucide-react";
import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";
import SectionHeading from "@/components/SectionHeading";
import { blogs, formatBlogDate } from "@/data/blogs";

export const metadata = {
  title: "Wellness Blogs: Ayurvedic Product Guides, Benefits & Uses",
  description:
    "Read Nohar Cosmetics wellness blogs: easy guides to Ayurvedic and wellness products, their benefits, how to use them and the precautions to follow.",
  alternates: { canonical: "/blogs" },
  openGraph: {
    type: "website",
    url: "/blogs",
    title: "Wellness Blogs | Nohar Cosmetics",
    description: "Easy guides to Ayurvedic and wellness products from Nohar Cosmetics, Nashik.",
  },
};

export default function BlogsPage() {
  return (
    <>
      <Navbar />
      <main className="mx-auto w-full max-w-[1240px] px-4 py-12 md:px-8 md:py-20">
        <h1 className="sr-only">Nohar Cosmetics Wellness Blogs</h1>
        <SectionHeading eyebrow="Blogs" title={<>Wellness guides from <em>Nohar</em></>}>
          Simple, honest guides to the products we sell: what they are for, how to use them and what
          to be careful about.
        </SectionHeading>

        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {blogs.map((blog) => (
            <Link
              className="group overflow-hidden rounded-3xl border border-line bg-white shadow-soft transition-colors hover:border-gold"
              href={`/blogs/${blog.slug}`}
              key={blog.slug}
            >
              <div className="relative aspect-square bg-sand">
                <Image
                  alt={blog.imageAlt}
                  className="object-cover"
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 400px"
                  src={blog.image}
                />
              </div>
              <div className="p-6">
                <p className="flex items-center gap-3 text-[11px] tracking-[0.18em] text-gold uppercase">
                  {blog.category}
                  <span className="inline-flex items-center gap-1 tracking-normal text-muted normal-case">
                    <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                    {blog.readTime}
                  </span>
                </p>
                <h2 className="mt-3 text-[18px] font-medium leading-[1.4] text-forest group-hover:text-gold">
                  {blog.title}
                </h2>
                <p className="mt-2 flex items-center gap-1.5 text-[13px] text-muted">
                  <CalendarDays className="h-3.5 w-3.5" aria-hidden="true" />
                  <time dateTime={blog.publishedAt}>{formatBlogDate(blog.publishedAt)}</time>
                </p>
                <p className="mt-3 line-clamp-3 text-[14px] leading-[1.7] text-muted">{blog.excerpt}</p>
                <span className="mt-4 inline-flex items-center gap-2 text-[13px] font-medium text-forest">
                  Read more
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </main>
      <Footer />
    </>
  );
}
