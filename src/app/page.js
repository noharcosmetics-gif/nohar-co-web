import Image from "next/image";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";
import OrderSteps from "@/components/OrderSteps";
import Products from "@/components/Products";
import TrustStrip from "@/components/TrustStrip";

export default function Home() {
  return (
    <div id="home">
      <Navbar />
      <main>
        <h1 className="sr-only">Nohar Cosmetics - Wellness Products</h1>
        {/* Full-width banner: 600-700px tall on large screens. The whole image is
            always shown; on very wide screens a blurred copy fills the sides. */}
        <section className="relative w-full overflow-hidden bg-[#2a1f17] xl:h-[clamp(600px,50vw,700px)]">
          <Image
            className="hidden scale-110 object-cover blur-2xl brightness-75 xl:block"
            src="/assets/banner.png"
            alt=""
            aria-hidden="true"
            fill
            sizes="100vw"
            loading="eager"
          />
          <Image
            className="relative h-auto w-full xl:h-full xl:object-contain"
            src="/assets/banner.png"
            alt="Wellness is a journey, not a destination. Take care of your body, it's the only place you have to live."
            width={1774}
            height={887}
            sizes="100vw"
            loading="eager"
            fetchPriority="high"
          />
        </section>
        <TrustStrip />
        <OrderSteps />
        <Products />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
