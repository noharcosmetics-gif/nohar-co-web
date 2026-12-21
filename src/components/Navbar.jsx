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
    <header className="sticky top-0 z-40 border-b border-line bg-white">
      <div className="mx-auto flex w-full max-w-[1392px] items-center justify-between gap-3 px-4 py-2 md:px-6 md:py-3">
        <a className="shrink-0" href="#home" aria-label="Nohar home">
          <Image
            className="h-auto w-[60px] md:w-[80px]"
            src="/assets/noharnewlogo.png"
            alt="Nohar Cosmetics"
            width={500}
            height={500}
            sizes="80px"
            loading="eager"
          />
        </a>

        <nav className="flex items-center gap-4 md:gap-9" aria-label="Primary navigation">
          {links.map((link) => (
            <a
              className="group relative whitespace-nowrap py-3 text-[13px] font-medium transition-colors hover:text-brand md:text-[15px]"
              href={link.href}
              key={link.title}
            >
              {link.title}
              <span className="absolute inset-x-0 bottom-1.5 h-0.5 origin-left scale-x-0 rounded-full bg-brand transition-transform duration-300 group-hover:scale-x-100" />
            </a>
          ))}
          <a
            className="inline-flex h-10 w-10 items-center justify-center gap-2 rounded-full bg-brand text-[14px] font-medium text-white transition-colors hover:bg-[#056f37] md:w-auto md:px-5"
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
