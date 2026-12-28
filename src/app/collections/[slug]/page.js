import Link from "next/link";
import { notFound } from "next/navigation";
import { ChevronRight } from "lucide-react";
import { FaWhatsapp } from "react-icons/fa";
import BlogCard from "@/components/BlogCard";
import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";
import { whatsappLink } from "@/config/contact";
import { MAIN_STORE_URL } from "@/config/site";
import { getCollections } from "@/lib/collections";

export async function generateStaticParams() {
  return (await getCollections()).map(({ slug }) => ({ slug }));
}

async function findCollection(params) {
  const { slug } = await params;
  const collection = (await getCollections()).find((item) => item.slug === slug);
  if (!collection) notFound();
  return collection;
}

export async function generateMetadata({ params }) {
  const { name, slug } = await findCollection(params);
  const title = `${name} Blogs & Product Guides`;
  const description = `Read easy guides to ${name} products: benefits, how to use them, side effects and who should be careful.`;
  const path = `/collections/${slug}`;
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: { type: "website", url: path, title, description },
  };
}

export default async function CollectionPage({ params }) {
  const { name, blogs } = await findCollection(params);

  return (
    <>
      <Navbar />
      <main className="mx-auto w-full max-w-[1240px] px-4 py-10 md:px-8 md:py-16">
        <nav aria-label="Breadcrumb" className="text-[13px] text-muted">
          <ol className="flex flex-wrap items-center gap-1.5">
            <li><Link className="hover:text-forest" href="/">Home</Link></li>
            <li aria-hidden="true"><ChevronRight className="h-3.5 w-3.5" /></li>
            <li><Link className="hover:text-forest" href="/#collections">Collections</Link></li>
            <li aria-hidden="true"><ChevronRight className="h-3.5 w-3.5" /></li>
            <li aria-current="page" className="text-foreground">{name}</li>
          </ol>
        </nav>

        <h1 className="mt-6 text-[28px] font-medium leading-[1.2] tracking-[-0.02em] text-forest md:text-[42px]">
          {name} <span className="text-gold">guides</span>
        </h1>
        <p className="mt-3 max-w-[560px] text-[14px] leading-[1.75] text-muted">
          What each product is for, how to use it and what to be careful about.
        </p>

        {blogs.length ? (
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {blogs.map((blog) => (
              <BlogCard blog={blog} href={`${MAIN_STORE_URL}/blogs/${blog.slug}`} key={blog.slug} />
            ))}
          </div>
        ) : (
          <div className="mt-10 rounded-3xl border border-line bg-white px-6 py-14 text-center shadow-soft">
            <h2 className="text-[20px] font-medium text-forest">{name} guides are coming soon</h2>
            <p className="mt-2 text-[14px] leading-[1.75] text-muted">
              Message us on WhatsApp to ask about {name} products.
            </p>
            <a
              className="mt-6 inline-flex h-12 items-center gap-2.5 rounded-full bg-forest px-7 text-[14px] font-medium text-white transition-colors hover:bg-forest-dark"
              href={whatsappLink(`Hi Nohar, I would like to know more about ${name} products.`)}
              target="_blank"
              rel="noopener noreferrer"
            >
              <FaWhatsapp className="h-[18px] w-[18px]" aria-hidden="true" />
              Chat on WhatsApp
            </a>
          </div>
        )}
      </main>
      <Footer />
    </>
  );
}
