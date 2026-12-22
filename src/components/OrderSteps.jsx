import { MessageCircle, PackageCheck, Pointer } from "lucide-react";
import SectionHeading from "@/components/SectionHeading";

const steps = [
  {
    icon: Pointer,
    title: "Choose a product",
    text: "Browse our collections and pick what suits you.",
  },
  {
    icon: MessageCircle,
    title: "Tap Buy Now",
    text: "WhatsApp opens with the product name already filled in.",
  },
  {
    icon: PackageCheck,
    title: "Confirm with us",
    text: "Our team shares the price and delivery details with you.",
  },
];

export default function OrderSteps() {
  return (
    <section className="bg-cream" aria-labelledby="how-to-order">
      <div className="mx-auto w-full max-w-[1240px] px-5 py-20 md:px-8 md:py-28">
        <SectionHeading
          id="how-to-order"
          eyebrow="How to order"
          title={
            <>
              As easy as <em>a message</em>
            </>
          }
          center
        >
          No sign-up and no online payment. Just pick a product and talk to our team.
        </SectionHeading>

        <div className="relative mt-16 md:mt-20">
          {/* Thin gold line joining the three steps on wider screens. */}
          <div
            className="absolute top-8 right-[16.6%] left-[16.6%] hidden h-px bg-gradient-to-r from-gold/0 via-gold/60 to-gold/0 md:block"
            aria-hidden="true"
          />
          <ol className="relative grid gap-12 md:grid-cols-3 md:gap-8">
            {steps.map(({ icon: Icon, title, text }, index) => (
              <li className="group flex flex-col items-center text-center" key={title}>
                <span className="relative grid h-16 w-16 place-items-center rounded-full bg-white text-forest shadow-soft ring-1 ring-line transition-all duration-300 group-hover:bg-forest group-hover:text-gold-light">
                  <Icon className="h-6 w-6 stroke-[1.5]" aria-hidden="true" />
                  <span className="absolute -top-1 -right-1 grid h-6 w-6 place-items-center rounded-full bg-gold text-[11px] font-medium text-white ring-4 ring-cream">
                    {index + 1}
                  </span>
                </span>
                <p className="mt-7 font-display font-medium text-[13px] text-gold">
                  Step {String(index + 1).padStart(2, "0")}
                </p>
                <h3 className="mt-2 font-display font-medium text-[19px] leading-tight text-forest">{title}</h3>
                <p className="mt-3 max-w-[280px] text-[14px] leading-[1.75] text-muted">{text}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
