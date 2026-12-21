import { Mail, MapPin, Phone } from "lucide-react";
import { FaWhatsapp } from "react-icons/fa";
import SectionHeading from "@/components/SectionHeading";
import { ADDRESS, EMAIL, PHONE, PHONE_HREF, whatsappLink } from "@/config/contact";

const items = [
  { title: "Call Us", value: PHONE, href: PHONE_HREF, icon: Phone },
  { title: "WhatsApp", value: PHONE, href: whatsappLink(), icon: FaWhatsapp, external: true },
  { title: "Email", value: EMAIL, href: `mailto:${EMAIL}`, icon: Mail },
  {
    title: "Address",
    value: ADDRESS,
    href: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(ADDRESS)}`,
    icon: MapPin,
    external: true,
  },
];

export default function Contact() {
  return (
    <section className="scroll-mt-20 bg-[#f7fbf8] py-12 md:scroll-mt-24 md:py-16" id="contact">
      <div className="mx-auto w-full max-w-[1392px] px-4 md:px-6">
        <SectionHeading>Contact Us</SectionHeading>
        <div className="mt-8 grid gap-4 sm:grid-cols-2 md:mt-10 lg:grid-cols-4">
          {items.map(({ title, value, href, icon: Icon, external }) => (
            <a
              className="group rounded-[14px] border border-line bg-white p-5 transition-colors hover:border-brand"
              href={href}
              key={title}
              {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
            >
              <span className="grid h-11 w-11 place-items-center rounded-full bg-brand-soft text-brand">
                <Icon className="h-5 w-5" aria-hidden="true" />
              </span>
              <h3 className="mt-4 text-[13px] text-muted">{title}</h3>
              <p className="mt-1 text-[15px] leading-[1.6] font-medium break-words group-hover:text-brand">
                {value}
              </p>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
