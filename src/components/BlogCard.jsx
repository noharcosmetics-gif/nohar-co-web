import Image from "next/image";
import Link from "next/link";
import { ArrowRight, CalendarDays, Clock } from "lucide-react";
import { formatBlogDate } from "@/data/blogs";

// Blog preview card. Blogs on another website (an https link) open in a new tab.
export default function BlogCard({ blog, href }) {
  const external = href.startsWith("https://");
  return (
    <Link
      className="group overflow-hidden rounded-3xl border border-line bg-white shadow-soft transition-colors hover:border-gold"
      href={href}
      {...(external ? { target: "_blank", rel: "noopener" } : {})}
    >
      <div className="relative aspect-square bg-white">
        <Image
          alt={blog.imageAlt}
          className="object-contain"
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
          {external ? "Read on nohar.in" : "Read more"}
          <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
        </span>
      </div>
    </Link>
  );
}
