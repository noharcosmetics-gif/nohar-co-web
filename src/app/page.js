import Image from "next/image";
import Contact from "@/components/Contact";
import Navbar from "@/components/Navbar";
import Products from "@/components/Products";

export default function Home() {
  return (
    <div id="home">
      <Navbar />
      <main>
        <h1 className="sr-only">Nohar Cosmetics - Wellness Products</h1>
        <section className="mx-auto w-full max-w-[1392px] px-4 pt-4 md:px-6 md:pt-6">
          <Image
            className="h-auto w-full rounded-xl md:rounded-[18px]"
            src="/assets/banner.png"
            alt="Wellness is a journey, not a destination. Take care of your body, it's the only place you have to live."
            width={1774}
            height={887}
            sizes="(max-width: 1392px) 100vw, 1344px"
            loading="eager"
            fetchPriority="high"
          />
        </section>
        <Products />
        <Contact />
      </main>
      <footer className="bg-[#111821] px-4 py-6 text-center text-[13px] text-[#c6ccd3]">
        © 2026 Nohar Cosmetics. All rights reserved.
      </footer>
    </div>
  );
}
