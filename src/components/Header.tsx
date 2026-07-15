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
    <header className="absolute inset-x-0 top-0 z-40 border-b border-line/80 bg-ink/70 backdrop-blur-md">
      <div className="mx-auto flex max-w-[1640px] items-center justify-between px-[clamp(20px,5vw,88px)] py-4">
        <Link
          href="/"
          onClick={close}
          className="font-display text-[1.35rem] font-extrabold tracking-tight text-paper sm:text-2xl"
        >
          {site.brand}
        </Link>

        <nav className="hidden items-center gap-8 md:flex" aria-label="Principal">
          {links.map((link) => {
            const active =
              pathname === link.href || pathname.startsWith(`${link.href}/`);
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`text-[11px] font-semibold uppercase tracking-[0.28em] transition ${
                  active ? "text-paper" : "text-grey-2 hover:text-paper"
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
            className="border border-line-2 px-3 py-2 text-[10px] font-semibold uppercase tracking-[0.22em] text-paper transition hover:border-accent hover:text-accent"
          >
            WhatsApp
          </a>
        </nav>

        <button
          type="button"
          className="text-[11px] font-semibold uppercase tracking-[0.28em] text-paper md:hidden"
          aria-expanded={open}
          aria-label={open ? "Cerrar menú" : "Abrir menú"}
          onClick={() => setOpen((value) => !value)}
        >
          {open ? "Cerrar" : "Menú"}
        </button>
      </div>

      {open ? (
        <div className="border-t border-line bg-ink px-[clamp(20px,5vw,88px)] py-6 md:hidden">
          <nav className="flex flex-col gap-4">
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={close}
                className="font-display text-3xl font-extrabold tracking-tight text-paper"
              >
                {link.label}
              </Link>
            ))}
            <a
              href={whatsappHref(generalWhatsappMessage())}
              target="_blank"
              rel="noopener noreferrer"
              onClick={close}
              className="pt-2 text-[11px] font-semibold uppercase tracking-[0.28em] text-accent"
            >
              {site.whatsapp.label}
            </a>
          </nav>
        </div>
      ) : null}
    </header>
  );
}
