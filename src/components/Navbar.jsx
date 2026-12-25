"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import { FaWhatsapp } from "react-icons/fa";
import { whatsappLink } from "@/config/contact";

const links = [
  { title: "Home", href: "/#home" },
  { title: "Products", href: "/#products" },
  { title: "Blogs", href: "/blogs" },
  { title: "Contact Us", href: "/#contact" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  // Close the mobile menu when the screen grows to desktop size or Escape is pressed.
  useEffect(() => {
    if (!open) return undefined;
    const desktop = window.matchMedia("(min-width: 768px)");
    const close = () => desktop.matches && setOpen(false);
    const onKey = (event) => event.key === "Escape" && setOpen(false);
    desktop.addEventListener("change", close);
    window.addEventListener("keydown", onKey);
    return () => {
      desktop.removeEventListener("change", close);
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-cream/95 backdrop-blur">
      <div className="mx-auto flex w-full max-w-[1320px] items-center justify-between gap-3 px-4 py-2 md:px-8 md:py-3">
        <Link className="shrink-0" href="/#home" aria-label="Nohar home" onClick={() => setOpen(false)}>
          <Image
            className="h-auto w-[52px] md:w-[74px]"
            src="/assets/noharnewlogo.png"
            alt="Nohar Cosmetics"
            width={500}
            height={500}
            sizes="74px"
            loading="eager"
          />
        </Link>

        <nav className="hidden items-center gap-10 md:flex" aria-label="Primary navigation">
          {links.map((link) => (
            <Link
              className="group relative flex flex-col items-center py-3 text-[15px] whitespace-nowrap text-foreground transition-colors hover:text-forest"
              href={link.href}
              key={link.title}
            >
              {link.title}
              <span
                className="absolute bottom-1 h-1 w-1 scale-0 rounded-full bg-gold transition-transform duration-300 group-hover:scale-100"
                aria-hidden="true"
              />
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <a
            className="inline-flex h-10 w-10 items-center justify-center gap-2 rounded-full border border-forest text-[14px] font-medium text-forest transition-colors hover:bg-forest hover:text-white md:h-11 md:w-auto md:px-5"
            href={whatsappLink()}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="WhatsApp"
          >
            <FaWhatsapp className="h-[18px] w-[18px] md:h-5 md:w-5" aria-hidden="true" />
            <span className="max-md:hidden">WhatsApp</span>
          </a>
          <button
            type="button"
            className="grid h-10 w-10 place-items-center rounded-full bg-forest text-white md:hidden"
            onClick={() => setOpen((value) => !value)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
          >
            {open ? <X className="h-5 w-5" aria-hidden="true" /> : <Menu className="h-5 w-5" aria-hidden="true" />}
          </button>
        </div>
      </div>

      {/* Mobile menu: slides open below the bar. */}
      <div
        id="mobile-menu"
        className={`grid overflow-hidden transition-[grid-template-rows] duration-300 ease-out md:hidden ${
          open ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
        }`}
        inert={!open}
      >
        <nav className="min-h-0" aria-label="Mobile navigation">
          <ul className="border-t border-line px-4 pt-2 pb-4">
            {links.map((link) => (
              <li key={link.title}>
                <Link
                  className="flex items-center justify-between border-b border-line/70 py-3.5 text-[14px] font-medium text-forest"
                  href={link.href}
                  onClick={() => setOpen(false)}
                >
                  {link.title}
                  <span className="h-1.5 w-1.5 rounded-full bg-gold" aria-hidden="true" />
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
}
