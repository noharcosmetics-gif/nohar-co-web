import Image from "next/image";
import { FaWhatsapp } from "react-icons/fa";
import { whatsappLink } from "@/config/contact";

const links = [
  { title: "Home", href: "#home" },
  { title: "Products", href: "#products" },
  { title: "Contact Us", href: "#contact" },
];

export default function Navbar() {
  return (
    <header className="sticky top-0 z-40 border-b border-line bg-cream/95 backdrop-blur">
      <div className="mx-auto flex w-full max-w-[1320px] items-center justify-between gap-3 px-4 py-2 md:px-8 md:py-3">
        <a className="shrink-0" href="#home" aria-label="Nohar home">
          <Image
            className="h-auto w-[58px] md:w-[74px]"
            src="/assets/noharnewlogo.png"
            alt="Nohar Cosmetics"
            width={500}
            height={500}
            sizes="74px"
            loading="eager"
          />
        </a>

        <nav className="flex items-center gap-4 md:gap-10" aria-label="Primary navigation">
          {links.map((link) => (
            <a
              className="group relative flex flex-col items-center py-3 text-[13px] whitespace-nowrap text-foreground transition-colors hover:text-forest md:text-[15px]"
              href={link.href}
              key={link.title}
            >
              {link.title}
              <span
                className="absolute bottom-1 h-1 w-1 scale-0 rounded-full bg-gold transition-transform duration-300 group-hover:scale-100"
                aria-hidden="true"
              />
            </a>
          ))}
          <a
            className="inline-flex h-10 w-10 items-center justify-center gap-2 rounded-full border border-forest text-[14px] font-medium text-forest transition-colors hover:bg-forest hover:text-white md:h-11 md:w-auto md:px-5"
            href={whatsappLink()}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="WhatsApp"
          >
            <FaWhatsapp className="h-5 w-5" aria-hidden="true" />
            <span className="max-md:hidden">WhatsApp</span>
          </a>
        </nav>
      </div>
    </header>
  );
}
