import Image from "next/image";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import SectionHeading from "@/components/SectionHeading";
import { getCollections } from "@/lib/collections";

// Collection cards on the home page. Each one opens the page with that collection's blogs.
export default async function Collections() {
  const collections = await getCollections();
  if (!collections.length) return null;

  return (
    <section
      className="scroll-mt-20 bg-cream md:scroll-mt-24"
      id="collections"
      aria-labelledby="collections-heading"
    >
      <div className="mx-auto w-full max-w-[1320px] px-4 py-14 md:px-8 md:py-24">
        <SectionHeading id="collections-heading" eyebrow="Our brands" title={<>Our <em>collections</em></>} center />

        <ul className="mt-8 flex flex-wrap justify-center gap-3 md:mt-12 md:gap-5 xl:gap-4">
          {collections.map((collection) => (
            <li
              className="w-[calc((100%-12px)/2)] md:w-[calc((100%-40px)/3)] xl:w-[calc((100%-96px)/7)]"
              key={collection.id}
            >
              <Link
                className="group flex h-full flex-col justify-between rounded-[18px] border border-line bg-white p-3 shadow-soft transition-all duration-300 hover:-translate-y-1 hover:border-gold md:rounded-[22px] md:p-5 xl:p-4"
                href={`/collections/${collection.slug}`}
              >
                <span className="relative mx-auto block h-[84px] w-[84px] md:h-[116px] md:w-[116px]">
                  {collection.image ? (
                    <Image className="object-contain" src={collection.image} alt="" fill sizes="116px" />
                  ) : (
                    <span className="grid h-full w-full place-items-center text-[28px] font-medium text-gold" aria-hidden="true">
                      {collection.name.charAt(0)}
                    </span>
                  )}
                </span>
                <span className="mt-4 flex items-center justify-between gap-2">
                  <h3 className="min-w-0 text-[13px] leading-[1.35] font-medium text-forest md:text-[15px]">
                    {collection.name}
                  </h3>
                  <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-gold-soft text-gold transition-colors group-hover:bg-forest group-hover:text-white">
                    <ChevronRight className="h-4 w-4" aria-hidden="true" />
                  </span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
