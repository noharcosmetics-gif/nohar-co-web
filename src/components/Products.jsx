import Image from "next/image";
import { Leaf } from "lucide-react";
import { FaWhatsapp } from "react-icons/fa";
import SectionHeading from "@/components/SectionHeading";
import { whatsappLink } from "@/config/contact";
import { products } from "@/data/products";

function ProductCard({ product }) {
  return (
    <article className="flex flex-col rounded-2xl border border-line bg-white p-4 shadow-[0_10px_28px_rgba(20,34,26,0.05)] md:p-5">
      <div className="relative grid h-[210px] place-items-center overflow-hidden rounded-xl bg-[#f7fbf8] md:h-[240px]">
        {product.image ? (
          <Image
            className="object-contain p-4"
            src={product.image}
            alt={product.title}
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          />
        ) : (
          <Leaf className="h-14 w-14 stroke-[1.5] text-brand" aria-hidden="true" />
        )}
      </div>

      <h3 className="mt-4 text-[17px] leading-snug font-medium">{product.title}</h3>
      <p className="mt-2 mb-5 text-[14px] leading-[1.6] text-muted">{product.description}</p>

      <a
        className="mt-auto inline-flex h-11 items-center justify-center gap-2 rounded-lg bg-action text-[14px] font-medium text-white transition-colors hover:bg-action-dark"
        href={whatsappLink(`Hi Nohar, I want to buy ${product.title}. Please share the details.`)}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`Buy ${product.title} now on WhatsApp`}
      >
        <FaWhatsapp className="h-[18px] w-[18px]" aria-hidden="true" />
        Buy Now
      </a>
    </article>
  );
}

export default function Products() {
  return (
    <section
      className="mx-auto w-full max-w-[1392px] scroll-mt-20 px-4 py-12 md:scroll-mt-24 md:px-6 md:py-16"
      id="products"
    >
      <SectionHeading>Our Products</SectionHeading>
      <div className="mt-8 grid gap-5 sm:grid-cols-2 md:mt-10 lg:grid-cols-3 lg:gap-6">
        {products.map((product) => (
          <ProductCard product={product} key={product.id} />
        ))}
      </div>
    </section>
  );
}
