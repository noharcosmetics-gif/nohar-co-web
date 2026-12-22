"use client";

import { useState } from "react";
import Image from "next/image";
import { ArrowRight, ArrowUpRight, Check, Leaf, MessageCircle } from "lucide-react";
import { FaWhatsapp } from "react-icons/fa";
import SectionHeading from "@/components/SectionHeading";
import { whatsappLink } from "@/config/contact";

const ALL = "all";

const productLabel = (count) => `${count} ${count === 1 ? "product" : "products"}`;
const enquiryMessage = (product) =>
  `Hi,
I am interested to buy this product:
${product.title}`;
const askMessage = (product) =>
  `Hi Nohar, I have a question about ${product.title}.`;

const reassurance = [
  "Order directly on WhatsApp",
  "Our team confirms the price and delivery",
  "No online payment needed",
];

function Picture({ src, alt, sizes, className = "p-8" }) {
  return src ? (
    <Image
      className={`object-contain mix-blend-multiply transition-transform duration-700 ease-out group-hover:scale-[1.04] ${className}`}
      src={src}
      alt={alt}
      fill
      sizes={sizes}
    />
  ) : (
    <Leaf className="h-14 w-14 stroke-[1.1] text-gold" aria-hidden="true" />
  );
}

function EnquiryButton({ product, large = false }) {
  return (
    <a
      className={`group/buy inline-flex items-center justify-between gap-4 rounded-full bg-forest pr-1.5 pl-6 font-medium text-white transition-colors hover:bg-forest-dark ${
        large ? "h-12 text-[14px]" : "h-10 w-full pl-3 text-[12px] sm:h-12 sm:pl-6 sm:text-[14px]"
      }`}
      href={whatsappLink(enquiryMessage(product))}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Send an enquiry for ${product.title} on WhatsApp`}
    >
      <span className="inline-flex items-center gap-1.5 sm:gap-2.5">
        <FaWhatsapp className="h-4 w-4 sm:h-[18px] sm:w-[18px]" aria-hidden="true" />
        Send Enquiry
      </span>
      <span
        className={`place-items-center rounded-full bg-gold ${large ? "grid" : "hidden sm:grid"} h-9 w-9 text-white transition-transform duration-300 group-hover/buy:rotate-45`}
      >
        <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
      </span>
    </a>
  );
}

function Price({ product, large = false }) {
  return product.price ? (
    <p className={`font-display font-medium text-forest ${large ? "text-[24px]" : "text-[15px] sm:text-[18px]"}`}>
      {product.price}
    </p>
  ) : (
    <p className={`font-display font-medium text-muted ${large ? "text-[16px]" : "text-[12px] sm:text-[14px]"}`}>
      Price on request
    </p>
  );
}

/* ---------- Collections ---------- */

function FeaturedCollection({ collection, onSelect }) {
  return (
    <div className="group grid overflow-hidden rounded-[32px] bg-white shadow-soft ring-1 ring-line md:grid-cols-[1.05fr_1fr]">
      <div className="relative grid min-h-[280px] place-items-center bg-gradient-to-br from-sand via-cream to-white md:min-h-[420px]">
        <Picture
          src={collection.image}
          alt=""
          sizes="(max-width: 768px) 100vw, 50vw"
          className="p-10 md:p-16"
        />
      </div>
      <div className="flex flex-col justify-center border-t border-line p-8 md:border-t-0 md:border-l md:p-14">
        <p className="text-[11px] font-medium tracking-[0.28em] text-gold uppercase">
          Featured collection
        </p>
        <h3 className="mt-4 font-display font-medium text-[24px] leading-[1.2] text-forest md:text-[32px]">
          {collection.name}
        </h3>
        <p className="mt-4 max-w-[380px] text-[14px] leading-[1.8] text-muted">
          {productLabel(collection.productCount)} in this collection, each one available to order
          with our team on WhatsApp.
        </p>
        <button
          type="button"
          onClick={() => onSelect(collection.id)}
          className="group/btn mt-8 inline-flex h-13 w-fit items-center gap-3 rounded-full border border-forest pr-2 pl-6 text-[15px] font-medium text-forest transition-colors hover:bg-forest hover:text-white"
        >
          View products
          <span className="grid h-9 w-9 place-items-center rounded-full bg-forest text-white transition-colors group-hover/btn:bg-gold">
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </span>
        </button>
      </div>
    </div>
  );
}

function CollectionCard({ collection, active, onSelect }) {
  return (
    <button
      type="button"
      onClick={() => onSelect(collection.id)}
      aria-pressed={active}
      className="group flex w-full flex-col text-left"
    >
      <div
        className={`relative grid aspect-[4/3] w-full place-items-center overflow-hidden rounded-[18px] bg-gradient-to-br from-sand via-cream to-white ring-1 transition-all duration-500 group-hover:shadow-premium sm:rounded-[28px] ${
          active ? "ring-2 ring-gold" : "ring-line"
        }`}
      >
        <Picture
          src={collection.image}
          alt=""
          sizes="(max-width: 1024px) 50vw, 33vw"
          className="p-4 sm:p-10"
        />
      </div>
      <div className="mt-3 flex items-end justify-between gap-2 px-1 sm:mt-5 sm:gap-4">
        <div>
          <h3 className="font-display font-medium text-[14px] leading-snug text-forest sm:text-[19px]">{collection.name}</h3>
          <p className="mt-0.5 text-[12px] text-muted sm:mt-1 sm:text-[13px]">{productLabel(collection.productCount)}</p>
        </div>
        <span className="mb-1 hidden items-center gap-2 text-[13px] font-medium text-forest sm:inline-flex">
          <span className="relative after:absolute after:-bottom-0.5 after:left-0 after:h-px after:w-0 after:bg-gold after:transition-all after:duration-300 group-hover:after:w-full">
            Explore
          </span>
          <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" aria-hidden="true" />
        </span>
      </div>
    </button>
  );
}

/* ---------- Products ---------- */

function FeaturedProduct({ product }) {
  return (
    <article className="group grid overflow-hidden rounded-[32px] bg-white shadow-soft ring-1 ring-line lg:grid-cols-[1.1fr_1fr]">
      <div className="relative m-3 grid min-h-[340px] place-items-center overflow-hidden rounded-[24px] bg-gradient-to-br from-sand via-cream to-white md:min-h-[520px]">
        <Picture
          src={product.image}
          alt={product.title}
          sizes="(max-width: 1024px) 100vw, 55vw"
          className="p-10 md:p-14"
        />
      </div>
      <div className="flex flex-col justify-center px-7 pt-6 pb-9 md:px-12 md:py-14">
        {product.collection ? (
          <p className="text-[11px] font-medium tracking-[0.28em] text-gold uppercase">
            {product.collection}
          </p>
        ) : null}
        <h3 className="mt-4 font-display font-medium text-[22px] leading-[1.25] text-forest md:text-[28px]">
          {product.title}
        </h3>
        {product.description ? (
          <p className="mt-5 text-[14px] leading-[1.85] text-muted">{product.description}</p>
        ) : null}

        <div className="mt-7 border-y border-line py-5">
          <Price product={product} large />
        </div>

        <ul className="mt-6 space-y-3">
          {reassurance.map((line) => (
            <li className="flex items-center gap-3 text-[14px] text-forest" key={line}>
              <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-gold-soft text-gold">
                <Check className="h-3.5 w-3.5" aria-hidden="true" />
              </span>
              {line}
            </li>
          ))}
        </ul>

        <div className="mt-9 flex flex-wrap items-center gap-x-6 gap-y-4">
          <EnquiryButton product={product} large />
          <a
            className="inline-flex items-center gap-2 text-[14px] font-medium text-forest underline decoration-gold/50 underline-offset-[6px] transition-colors hover:decoration-gold"
            href={whatsappLink(askMessage(product))}
            target="_blank"
            rel="noopener noreferrer"
          >
            <MessageCircle className="h-4 w-4" aria-hidden="true" />
            Ask a question
          </a>
        </div>
      </div>
    </article>
  );
}

function ProductCard({ product }) {
  return (
    <article className="group flex flex-col overflow-hidden rounded-[18px] bg-white sm:rounded-[28px] ring-1 ring-line transition-all duration-500 hover:-translate-y-1.5 hover:shadow-premium">
      <div className="relative m-1.5 grid aspect-square place-items-center overflow-hidden rounded-[14px] sm:m-2.5 sm:rounded-[22px] bg-gradient-to-br from-sand via-cream to-white">
        <Picture
          src={product.image}
          alt={product.title}
          sizes="(max-width: 1024px) 50vw, 33vw"
          className="p-3 sm:p-8"
        />
        {product.collection ? (
          <span className="absolute top-4 left-4 hidden max-w-[75%] truncate sm:block rounded-full bg-white/90 px-3 py-1.5 text-[10px] font-medium tracking-[0.18em] text-forest uppercase backdrop-blur">
            {product.collection}
          </span>
        ) : null}
      </div>

      <div className="flex flex-1 flex-col px-3 pt-2 pb-3 sm:px-6 sm:pt-4 sm:pb-6">
        <h3 className="line-clamp-2 font-display font-medium text-[13px] leading-snug text-forest sm:line-clamp-none sm:text-[18px]">{product.title}</h3>
        {product.description ? (
          <p className="mt-2 line-clamp-2 hidden text-[14px] leading-[1.7] text-muted sm:block">
            {product.description}
          </p>
        ) : null}
        <div className="mt-auto pt-3 sm:pt-6">
          <div className="mb-3 border-t border-line pt-2.5 sm:mb-5 sm:pt-4">
            <Price product={product} />
          </div>
          <EnquiryButton product={product} />
        </div>
      </div>
    </article>
  );
}

function FilterTabs({ collections, activeId, onChange }) {
  const tabs = [{ id: ALL, name: "All products" }, ...collections];
  return (
    <div className="-mx-4 mt-7 overflow-x-auto px-4 [scrollbar-width:none] md:mx-0 md:mt-10 md:px-0 [&::-webkit-scrollbar]:hidden">
      <div
        className="inline-flex gap-1 rounded-full bg-white p-1.5 shadow-soft ring-1 ring-line"
        role="group"
        aria-label="Filter products by collection"
      >
        {tabs.map((tab) => {
          const active = tab.id === activeId;
          return (
            <button
              type="button"
              key={tab.id}
              onClick={() => onChange(tab.id)}
              aria-pressed={active}
              className={`h-9 shrink-0 rounded-full px-4 text-[13px] font-medium sm:h-10 sm:px-5 sm:text-[14px] whitespace-nowrap transition-colors ${
                active ? "bg-forest text-white" : "text-forest hover:bg-sand"
              }`}
            >
              {tab.name}
            </button>
          );
        })}
      </div>
    </div>
  );
}

function EmptyState({ title, text }) {
  return (
    <div className="mt-12 rounded-[32px] bg-white px-6 py-16 text-center shadow-soft ring-1 ring-line">
      <span className="mx-auto grid h-16 w-16 place-items-center rounded-full bg-gold-soft">
        <Leaf className="h-7 w-7 stroke-[1.25] text-gold" aria-hidden="true" />
      </span>
      <p className="mt-6 font-display font-medium text-[21px] text-forest">{title}</p>
      <p className="mx-auto mt-2 max-w-[420px] text-[14px] leading-[1.75] text-muted">{text}</p>
      <a
        className="mt-8 inline-flex h-12 items-center gap-2.5 rounded-full bg-forest px-7 text-[14px] font-medium text-white transition-colors hover:bg-forest-dark"
        href={whatsappLink()}
        target="_blank"
        rel="noopener noreferrer"
      >
        <FaWhatsapp className="h-[18px] w-[18px]" aria-hidden="true" />
        Chat on WhatsApp
      </a>
    </div>
  );
}

export default function CatalogSections({ collections, products }) {
  const [activeId, setActiveId] = useState(ALL);

  const activeCollection = collections.find((collection) => collection.id === activeId);
  const shown = activeCollection
    ? products.filter((product) => product.collectionId === activeId)
    : products;

  const openCollection = (id) => {
    setActiveId(id);
    document.getElementById("products")?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <>
      {collections.length ? (
        <section
          className="scroll-mt-20 border-t border-line bg-white md:scroll-mt-24"
          id="collections"
          aria-labelledby="collections-heading"
        >
          <div className="mx-auto w-full max-w-[1240px] px-4 py-14 md:px-8 md:py-28">
            <SectionHeading
              id="collections-heading"
              eyebrow="Collections"
              title={
                <>
                  Curated for <em>everyday wellness</em>
                </>
              }
            >
              Explore a collection to see every product in it.
            </SectionHeading>

            <div className="mt-8 md:mt-16">
              {/* One collection: a wide feature card on tablets and up, the normal 2-column
                  grid on phones. */}
              {collections.length === 1 ? (
                <div className="hidden md:block">
                  <FeaturedCollection collection={collections[0]} onSelect={openCollection} />
                </div>
              ) : null}
              {collections.length ? (
                <div className={`grid grid-cols-2 gap-x-3 gap-y-6 sm:gap-x-7 sm:gap-y-12 lg:grid-cols-3 ${collections.length === 1 ? "md:hidden" : ""}`}>
                  {collections.map((collection) => (
                    <CollectionCard
                      key={collection.id}
                      collection={collection}
                      active={collection.id === activeId}
                      onSelect={openCollection}
                    />
                  ))}
                </div>
              ) : null}
            </div>
          </div>
        </section>
      ) : null}

      <section
        className="scroll-mt-20 bg-cream md:scroll-mt-24"
        id="products"
        aria-labelledby="products-heading"
      >
        <div className="mx-auto w-full max-w-[1240px] px-4 py-14 md:px-8 md:py-28">
          <SectionHeading
            id="products-heading"
            eyebrow={activeCollection ? "Collection" : "The range"}
            title={
              activeCollection ? (
                activeCollection.name
              ) : (
                <>
                  Our <em>products</em>
                </>
              )
            }
          />

          {collections.length > 1 ? (
            <FilterTabs collections={collections} activeId={activeId} onChange={setActiveId} />
          ) : null}

          {shown.length === 1 ? (
            <div className="mt-8 sm:mt-12">
              <FeaturedProduct product={shown[0]} />
            </div>
          ) : shown.length ? (
            <div className="mt-8 grid grid-cols-2 gap-3 sm:mt-12 sm:gap-7 lg:grid-cols-3">
              {shown.map((product) => (
                <ProductCard product={product} key={product.id} />
              ))}
            </div>
          ) : activeCollection ? (
            <EmptyState
              title="New products coming soon"
              text={`We are adding products to ${activeCollection.name}. Message us on WhatsApp to ask what is available.`}
            />
          ) : (
            <EmptyState
              title="Our product list is being updated"
              text="Message us on WhatsApp and our team will tell you what is available."
            />
          )}
        </div>
      </section>
    </>
  );
}
