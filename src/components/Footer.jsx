import Image from "next/image";
import Link from "next/link";
import { FaWhatsapp } from "react-icons/fa";
import { EMAIL, FSSAI, GSTIN, PHONE, PHONE_HREF, whatsappLink } from "@/config/contact";

const links = [
  { title: "Home", href: "/#home" },
  { title: "Products", href: "/#products" },
  { title: "Blogs", href: "/blogs" },
  { title: "Contact Us", href: "/#contact" },
];

export default function Footer() {
  return (
    <footer className="bg-[#102a1e] text-white">
      <div className="mx-auto grid w-full max-w-[1240px] grid-cols-[1fr_1.5fr] gap-8 px-4 py-12 md:grid-cols-[1.4fr_1fr_1fr] md:px-8">
        <div className="col-span-2 md:col-span-1">
          <span className="inline-flex rounded-2xl bg-cream px-4 py-3">
            <Image src="/assets/noharnewlogo.png" alt="Nohar Cosmetics" width={500} height={500} sizes="64px" className="h-16 w-16" />
          </span>
          <p className="mt-5 font-display font-medium text-[16px] text-white/90">
            Wellness Anytime, Anywhere.
          </p>
          <p className="mt-2 max-w-[320px] text-[14px] leading-[1.75] text-white/55">
            All orders on this website are placed directly with our team on WhatsApp.
          </p>
        </div>

        <nav aria-label="Footer">
          <p className="text-[11px] tracking-[0.24em] text-gold-light uppercase">Explore</p>
          <ul className="mt-4 space-y-2.5 text-[13px] md:mt-5 md:space-y-3 md:text-[14px]">
            {links.map((link) => (
              <li key={link.href}>
                <Link className="text-white/70 transition-colors hover:text-white" href={link.href}>
                  {link.title}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <p className="text-[11px] tracking-[0.24em] text-gold-light uppercase">Contact</p>
          <ul className="mt-4 space-y-2.5 text-[13px] md:mt-5 md:space-y-3 md:text-[14px]">
            <li>
              <a className="text-white/70 transition-colors hover:text-white" href={PHONE_HREF}>
                {PHONE}
              </a>
            </li>
            <li>
              <a className="break-words text-white/70 transition-colors hover:text-white" href={`mailto:${EMAIL}`}>
                {EMAIL}
              </a>
            </li>
            <li>
              <a
                className="inline-flex items-center gap-2 text-white/70 transition-colors hover:text-white"
                href={whatsappLink()}
                target="_blank"
                rel="noopener noreferrer"
              >
                <FaWhatsapp className="h-4 w-4" aria-hidden="true" />
                WhatsApp us
              </a>
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="mx-auto flex w-full max-w-[1240px] flex-col gap-2 px-4 py-5 text-[12px] text-white/45 md:flex-row md:items-center md:justify-between md:px-8 md:text-[13px]">
          <p>© 2026 Nohar Cosmetics. All rights reserved.</p>
          <p className="flex flex-wrap gap-x-5 gap-y-1">
            <span>GSTIN: {GSTIN}</span>
            <span>FSSAI No.: {FSSAI}</span>
          </p>
        </div>
      </div>
    </footer>
  );
}
