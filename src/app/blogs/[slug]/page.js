import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CalendarDays, CheckCircle2, ChevronRight, Clock, TriangleAlert } from "lucide-react";
import { FaWhatsapp } from "react-icons/fa";
import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";
import { whatsappLink } from "@/config/contact";
import { SITE_NAME, SITE_URL } from "@/config/site";
import { blogs, formatBlogDate, getBlog } from "@/data/blogs";

export function generateStaticParams() {
  return blogs.map((blog) => ({ slug: blog.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const blog = getBlog(slug);
  if (!blog) notFound();

  const path = `/blogs/${slug}`;
  return {
    title: { absolute: blog.metaTitle },
    description: blog.metaDescription,
    keywords: blog.keywords,
    alternates: { canonical: path },
    openGraph: {
      type: "article",
      url: path,
      title: blog.title,
      description: blog.metaDescription,
      siteName: SITE_NAME,
      locale: "en_IN",
      publishedTime: blog.publishedAt,
      modifiedTime: blog.updatedAt,
      section: blog.category,
      images: [{ url: blog.image, width: blog.imageWidth, height: blog.imageHeight, alt: blog.imageAlt }],
    },
    twitter: {
      card: "summary_large_image",
      title: blog.title,
      description: blog.metaDescription,
      images: [blog.image],
    },
  };
}

function structuredData(blog) {
  const url = `${SITE_URL}/blogs/${blog.slug}`;
  return [
    {
      "@context": "https://schema.org",
      "@type": "BlogPosting",
      headline: blog.title,
      description: blog.metaDescription,
      image: new URL(blog.image, SITE_URL).href,
      datePublished: blog.publishedAt,
      dateModified: blog.updatedAt,
      inLanguage: "en-IN",
      mainEntityOfPage: url,
      keywords: blog.keywords.join(", "),
      author: { "@type": "Organization", name: SITE_NAME, url: SITE_URL },
      publisher: {
        "@type": "Organization",
        name: SITE_NAME,
        logo: { "@type": "ImageObject", url: `${SITE_URL}/assets/noharnewlogo.png` },
      },
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: blog.faqs.map((faq) => ({
        "@type": "Question",
        name: faq.q,
        acceptedAnswer: { "@type": "Answer", text: faq.a },
      })),
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
        { "@type": "ListItem", position: 2, name: "Blogs", item: `${SITE_URL}/blogs` },
        { "@type": "ListItem", position: 3, name: blog.shortTitle, item: url },
      ],
    },
  ];
}

function Heading({ id, children }) {
  return (
    <h2 id={id} className="mt-12 scroll-mt-28 text-[22px] font-medium leading-[1.3] text-forest md:text-[28px]">
      {children}
    </h2>
  );
}

function EnquiryButton({ product }) {
  return (
    <a
      className="mt-5 inline-flex items-center justify-center gap-2 rounded-full bg-white px-6 py-3 text-[14px] font-medium text-forest transition-colors hover:bg-cream"
      href={whatsappLink(`Hi Nohar, I would like to enquire about ${product}.`)}
      target="_blank"
      rel="noopener noreferrer"
    >
      <FaWhatsapp className="h-5 w-5" aria-hidden="true" />
      Send Enquiry on WhatsApp
    </a>
  );
}

const contents = [
  { id: "what-is-it", label: "What it is" },
  { id: "benefits", label: "Benefits" },
  { id: "who-for", label: "Who it is for" },
  { id: "how-to-use", label: "How to apply" },
  { id: "precautions", label: "Precautions" },
  { id: "hindi", label: "हिंदी में" },
  { id: "faqs", label: "FAQs" },
];

export default async function BlogPage({ params }) {
  const { slug } = await params;
  const blog = getBlog(slug);
  if (!blog) notFound();

  return (
    <>
      <Navbar />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData(blog)).replace(/</g, "\\u003c") }}
      />
      <main className="mx-auto w-full max-w-[860px] px-4 py-10 md:px-8 md:py-16">
        <nav aria-label="Breadcrumb" className="text-[13px] text-muted">
          <ol className="flex flex-wrap items-center gap-1.5">
            <li><Link className="hover:text-forest" href="/">Home</Link></li>
            <li aria-hidden="true"><ChevronRight className="h-3.5 w-3.5" /></li>
            <li><Link className="hover:text-forest" href="/blogs">Blogs</Link></li>
            <li aria-hidden="true"><ChevronRight className="h-3.5 w-3.5" /></li>
            <li aria-current="page" className="text-foreground">{blog.shortTitle}</li>
          </ol>
        </nav>

        <article className="mt-6">
          <header>
            <p className="text-[11px] tracking-[0.2em] text-gold uppercase">{blog.category}</p>
            <h1 className="mt-3 text-[28px] font-medium leading-[1.2] tracking-[-0.02em] text-forest md:text-[42px]">
              {blog.title}
            </h1>
            <p className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-1 text-[13px] text-muted">
              <span className="inline-flex items-center gap-1.5">
                <CalendarDays className="h-4 w-4" aria-hidden="true" />
                <time dateTime={blog.publishedAt}>{formatBlogDate(blog.publishedAt)}</time>
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Clock className="h-4 w-4" aria-hidden="true" />
                {blog.readTime}
              </span>
              <span>By {SITE_NAME}</span>
            </p>
          </header>

          <div className="relative mt-8 aspect-square overflow-hidden rounded-3xl border border-line bg-sand md:mx-auto md:max-w-[560px]">
            <Image
              alt={blog.imageAlt}
              className="object-cover"
              fill
              priority
              sizes="(max-width: 768px) 100vw, 560px"
              src={blog.image}
            />
          </div>

          <div className="mt-8 space-y-4 text-[15px] leading-[1.85] text-foreground/85 md:text-[16px]">
            {blog.intro.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>

          <nav aria-label="On this page" className="mt-8 rounded-2xl border border-line bg-white p-5">
            <p className="text-[11px] tracking-[0.2em] text-gold uppercase">On this page</p>
            <ul className="mt-3 flex flex-wrap gap-2">
              {contents.map((item) => (
                <li key={item.id}>
                  <a
                    className="inline-flex rounded-full border border-line px-3.5 py-1.5 text-[13px] text-forest transition-colors hover:border-forest"
                    href={`#${item.id}`}
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <Heading id="what-is-it">What is {blog.productName}?</Heading>
          <dl className="mt-5 divide-y divide-line overflow-hidden rounded-2xl border border-line bg-white">
            {blog.quickFacts.map((fact) => (
              <div className="grid grid-cols-[130px_1fr] gap-4 px-5 py-3.5 text-[14px] md:grid-cols-[180px_1fr]" key={fact.label}>
                <dt className="text-muted">{fact.label}</dt>
                <dd className="font-medium text-forest">{fact.value}</dd>
              </div>
            ))}
          </dl>

          <Heading id="benefits">Benefits of {blog.productName}</Heading>
          <ul className="mt-5 grid gap-4 sm:grid-cols-2">
            {blog.benefits.map((benefit) => (
              <li className="rounded-2xl border border-line bg-white p-5" key={benefit.title}>
                <h3 className="flex items-start gap-2.5 text-[16px] font-medium text-forest">
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-gold" aria-hidden="true" />
                  {benefit.title}
                </h3>
                <p className="mt-2 text-[14px] leading-[1.75] text-muted">{benefit.text}</p>
              </li>
            ))}
          </ul>

          <Heading id="who-for">Who can use {blog.productName}?</Heading>
          <ul className="mt-5 space-y-2.5 text-[15px] leading-[1.75] text-foreground/85">
            {blog.whoFor.map((item) => (
              <li className="flex gap-3" key={item}>
                <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-gold" aria-hidden="true" />
                {item}
              </li>
            ))}
          </ul>

          <Heading id="how-to-use">How to apply {blog.productName}</Heading>
          <ol className="mt-5 space-y-4">
            {blog.howToUse.map((step, index) => (
              <li className="flex gap-4" key={step}>
                <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-forest text-[14px] font-medium text-white">
                  {index + 1}
                </span>
                <p className="pt-1 text-[15px] leading-[1.75] text-foreground/85">{step}</p>
              </li>
            ))}
          </ol>
          <div className="mt-6 rounded-2xl bg-gold-soft p-5">
            <h3 className="text-[15px] font-medium text-forest">Tips for better results</h3>
            <ul className="mt-3 space-y-2 text-[14px] leading-[1.7] text-foreground/80">
              {blog.tips.map((tip) => (
                <li className="flex gap-3" key={tip}>
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-gold" aria-hidden="true" />
                  {tip}
                </li>
              ))}
            </ul>
          </div>

          <Heading id="precautions">Precautions and when to see a doctor</Heading>
          <div className="mt-5 rounded-2xl border border-[#ecd3c4] bg-[#fdf4ee] p-5">
            <ul className="space-y-2.5 text-[14px] leading-[1.75] text-foreground/85">
              {blog.precautions.map((item) => (
                <li className="flex gap-3" key={item}>
                  <TriangleAlert className="mt-1 h-4 w-4 shrink-0 text-[#b4552d]" aria-hidden="true" />
                  {item}
                </li>
              ))}
            </ul>
          </div>

          <section aria-labelledby="hindi" lang="hi">
            <Heading id="hindi">{blog.hindi.heading}</Heading>
            <div className="mt-5 space-y-4 text-[15px] leading-[1.9] text-foreground/85">
              {blog.hindi.paragraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
          </section>

          <Heading id="faqs">Frequently asked questions</Heading>
          <div className="mt-5 divide-y divide-line rounded-2xl border border-line bg-white">
            {blog.faqs.map((faq) => (
              <details className="group px-5 py-4" key={faq.q}>
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-[15px] font-medium text-forest">
                  <h3>{faq.q}</h3>
                  <ChevronRight className="h-4 w-4 shrink-0 transition-transform group-open:rotate-90" aria-hidden="true" />
                </summary>
                <p className="mt-3 text-[14px] leading-[1.75] text-muted">{faq.a}</p>
              </details>
            ))}
          </div>

          <aside className="mt-12 rounded-3xl bg-forest p-6 text-white md:p-8">
            <h2 className="text-[20px] font-medium md:text-[24px]">Order {blog.productName} from Nohar Cosmetics</h2>
            <p className="mt-2 text-[14px] leading-[1.75] text-white/70">
              Message our team on WhatsApp to check availability and place your order.
            </p>
            <EnquiryButton product={blog.productName} />
          </aside>

          <p className="mt-8 text-[12px] leading-[1.7] text-muted">
            This article is for general information and does not replace advice from a doctor. Always read
            the label and follow the directions on the pack.
          </p>
        </article>
      </main>
      <Footer />
    </>
  );
}
