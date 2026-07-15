"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import {
  generalWhatsappMessage,
  site,
  whatsappHref,
} from "@/content/site";

const links = [
  { href: "/cursos", label: "Cursos" },
  { href: "/como-comprar", label: "Cómo comprar" },
  { href: "/youtube", label: "YouTube" },
];

export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  const close = () => setOpen(false);

  return (
    <header className="absolute inset-x-0 top-0 z-40">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-5 sm:px-8">
        <Link
          href="/"
          onClick={close}
          className="font-display text-2xl tracking-[0.08em] text-paper transition hover:text-ember sm:text-3xl"
        >
          {site.brand}
        </Link>

        <nav className="hidden items-center gap-8 md:flex">
          {links.map((link) => {
            const active =
              pathname === link.href || pathname.startsWith(`${link.href}/`);
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`text-sm tracking-wide transition ${
                  active ? "text-ember" : "text-paper-muted hover:text-paper"
                }`}
              >
                {link.label}
              </Link>
            );
          })}
          <a
            href={whatsappHref(generalWhatsappMessage())}
            target="_blank"
            rel="noopener noreferrer"
            className="border border-paper/30 px-4 py-2 text-xs tracking-[0.14em] uppercase text-paper transition hover:border-ember hover:text-ember"
          >
            WhatsApp
          </a>
        </nav>

        <button
          type="button"
          className="md:hidden text-paper"
          aria-expanded={open}
          aria-label={open ? "Cerrar menú" : "Abrir menú"}
          onClick={() => setOpen((value) => !value)}
        >
          <span className="font-display text-lg tracking-widest">
            {open ? "Cerrar" : "Menú"}
          </span>
        </button>
      </div>

      {open ? (
        <div className="border-t border-paper/10 bg-ink/95 px-5 py-6 backdrop-blur md:hidden">
          <nav className="flex flex-col gap-4">
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={close}
                className="font-display text-2xl tracking-wide text-paper"
              >
                {link.label}
              </Link>
            ))}
            <a
              href={whatsappHref(generalWhatsappMessage())}
              target="_blank"
              rel="noopener noreferrer"
              onClick={close}
              className="pt-2 text-sm tracking-wide text-ember"
            >
              {site.whatsapp.label}
            </a>
          </nav>
        </div>
      ) : null}
    </header>
  );
}
