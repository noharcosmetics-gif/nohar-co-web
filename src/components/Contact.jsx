import { ArrowUpRight, Mail, MapPin, Phone } from "lucide-react";
import { FaWhatsapp } from "react-icons/fa";
import { ADDRESS, EMAIL, PHONE, PHONE_HREF, whatsappLink } from "@/config/contact";

const items = [
  { title: "Call us", value: PHONE, href: PHONE_HREF, icon: Phone, action: "Call now" },
  { title: "Email us", value: EMAIL, href: `mailto:${EMAIL}`, icon: Mail, action: "Send an email" },
  {
    title: "Visit us",
    value: ADDRESS,
    href: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(ADDRESS)}`,
    icon: MapPin,
    action: "Get directions",
    external: true,
  },
];

export default function Contact() {
  return (
    <section
      className="relative scroll-mt-20 overflow-hidden bg-gradient-to-b from-forest-dark to-[#102a1e] text-white md:scroll-mt-24"
      id="contact"
      aria-labelledby="contact-heading"
    >
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(226,194,126,0.16),transparent_55%)]"
        aria-hidden="true"
      />

      <div className="relative mx-auto w-full max-w-[1240px] px-5 py-20 md:px-8 md:py-28">
        <div className="mx-auto flex max-w-[760px] flex-col items-center text-center">
          <p className="flex items-center gap-3 text-[11px] font-medium tracking-[0.28em] text-gold-light uppercase">
            <span className="h-px w-10 bg-current opacity-70" aria-hidden="true" />
            Get in touch
            <span className="h-px w-10 bg-current opacity-70" aria-hidden="true" />
          </p>
          <h2
            id="contact-heading"
            className="mt-5 font-display font-medium text-[28px] leading-[1.2] tracking-[-0.01em] md:text-[42px]"
          >
            Not sure what you need?<br className="hidden md:block" /> <em className="text-gold-light not-italic">Talk to us.</em>
          </h2>
          <p className="mt-6 max-w-[520px] text-[14px] leading-[1.8] text-white/65 md:text-[15px]">
            Message us on WhatsApp and our team will help you choose the right product.
          </p>
          <div className="mt-10 flex flex-wrap justify-center gap-4">
            <a
              className="inline-flex h-14 items-center gap-3 rounded-full bg-gold px-8 text-[15px] font-medium text-white shadow-[0_18px_40px_-16px_rgba(184,137,47,0.9)] transition-colors hover:bg-[#a37724]"
              href={whatsappLink()}
              target="_blank"
              rel="noopener noreferrer"
            >
              <FaWhatsapp className="h-5 w-5" aria-hidden="true" />
              Chat on WhatsApp
            </a>
            <a
              className="inline-flex h-14 items-center gap-3 rounded-full border border-white/25 px-8 text-[15px] font-medium text-white transition-colors hover:border-gold-light hover:text-gold-light"
              href={PHONE_HREF}
            >
              <Phone className="h-[18px] w-[18px]" aria-hidden="true" />
              {PHONE}
            </a>
          </div>
        </div>

        <ul className="mt-16 grid gap-5 md:mt-20 md:grid-cols-3">
          {items.map(({ title, value, href, icon: Icon, action, external }) => (
            <li key={title}>
              <a
                className="group flex h-full flex-col rounded-[28px] border border-white/10 bg-white/[0.04] p-7 backdrop-blur-sm transition-all duration-300 hover:-translate-y-1 hover:border-gold-light/40 hover:bg-white/[0.07]"
                href={href}
                {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
              >
                <span className="grid h-12 w-12 place-items-center rounded-full bg-gold/15 text-gold-light ring-1 ring-gold-light/30">
                  <Icon className="h-5 w-5 stroke-[1.5]" aria-hidden="true" />
                </span>
                <span className="mt-6 text-[11px] tracking-[0.24em] text-white/50 uppercase">
                  {title}
                </span>
                <span className="mt-2 text-[15px] leading-[1.6] break-words">{value}</span>
                <span className="mt-auto inline-flex items-center gap-2 pt-6 text-[13px] font-medium text-gold-light">
                  {action}
                  <ArrowUpRight
                    className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    aria-hidden="true"
                  />
                </span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
