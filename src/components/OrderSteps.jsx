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
    title: "Send an enquiry",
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
    <section className="border-t border-line bg-white" aria-labelledby="how-to-order">
      <div className="mx-auto w-full max-w-[1240px] px-4 py-14 md:px-8 md:py-28">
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

        <div className="relative mt-10 md:mt-20">
          {/* Thin gold line joining the three steps on wider screens. */}
          <div
            className="absolute top-8 right-[16.6%] left-[16.6%] hidden h-px bg-gradient-to-r from-gold/0 via-gold/60 to-gold/0 md:block"
            aria-hidden="true"
          />
          <ol className="relative grid gap-3 md:grid-cols-3 md:gap-8 md:gap-8">
            {steps.map(({ icon: Icon, title, text }, index) => (
              <li className="group flex items-start gap-4 rounded-2xl bg-cream p-4 ring-1 ring-line md:flex-col md:items-center md:gap-0 md:bg-transparent md:p-0 md:text-center md:ring-0" key={title}>
                <span className="relative grid h-12 w-12 shrink-0 place-items-center rounded-full bg-white md:h-16 md:w-16 text-forest shadow-soft ring-1 ring-line transition-all duration-300 group-hover:bg-forest group-hover:text-gold-light">
                  <Icon className="h-5 w-5 stroke-[1.5] md:h-6 md:w-6" aria-hidden="true" />
                  <span className="absolute -top-1 -right-1 grid h-6 w-6 place-items-center rounded-full bg-gold text-[11px] font-medium text-white ring-4 ring-white">
                    {index + 1}
                  </span>
                </span>
                <div className="min-w-0 md:flex md:flex-col md:items-center">
                <p className="font-display font-medium text-[12px] md:mt-7 md:text-[13px] text-gold">
                  Step {String(index + 1).padStart(2, "0")}
                </p>
                <h3 className="mt-0.5 font-display md:mt-2 font-medium text-[16px] leading-tight md:text-[19px] text-forest">{title}</h3>
                <p className="mt-1 text-[13px] leading-[1.6] text-muted md:mt-3 md:max-w-[280px] md:text-[14px] md:leading-[1.7]">{text}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
