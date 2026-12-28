import BlogCard from "@/components/BlogCard";
import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";
import SectionHeading from "@/components/SectionHeading";
import { blogs } from "@/data/blogs";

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
            <BlogCard blog={blog} href={`/blogs/${blog.slug}`} key={blog.slug} />
          ))}
        </div>
      </main>
      <Footer />
    </>
  );
}
