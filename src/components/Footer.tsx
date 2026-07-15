import Link from "next/link";
import {
  generalWhatsappMessage,
  site,
  whatsappHref,
} from "@/content/site";

export function Footer() {
  return (
    <footer className="mt-auto border-t border-line bg-black-2">
      <div className="mx-auto grid max-w-[1640px] gap-12 px-[clamp(20px,5vw,88px)] py-16 md:grid-cols-[1.3fr_1fr_1fr]">
        <div>
          <p className="font-display text-3xl font-extrabold tracking-tight text-paper">
            {site.brand}
          </p>
          <p className="mt-4 max-w-sm text-sm leading-relaxed text-grey-2">
            {site.tagline}. Compra directa por WhatsApp · pago a billetera o
            transferencia.
          </p>
        </div>

        <div>
          <p className="mb-4 text-[10px] font-semibold uppercase tracking-[0.32em] text-grey-2">
            Navegar
          </p>
          <ul className="space-y-3 text-sm text-grey-3">
            <li>
              <Link href="/cursos" className="hover:text-paper">
                Cursos
              </Link>
            </li>
            <li>
              <Link href="/como-comprar" className="hover:text-paper">
                Cómo comprar
              </Link>
            </li>
            <li>
              <Link href="/youtube" className="hover:text-paper">
                YouTube
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <p className="mb-4 text-[10px] font-semibold uppercase tracking-[0.32em] text-grey-2">
            Contacto
          </p>
          <ul className="space-y-3 text-sm text-grey-3">
            <li>
              <a
                href={whatsappHref(generalWhatsappMessage())}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-paper"
              >
                WhatsApp
              </a>
            </li>
            <li>
              <a
                href={site.socials.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-paper"
              >
                Instagram
              </a>
            </li>
            <li>
              <a
                href={site.socials.youtube}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-paper"
              >
                YouTube
              </a>
            </li>
            <li>
              <a
                href={site.socials.studio}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-paper"
              >
                Studio
              </a>
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t border-line px-[clamp(20px,5vw,88px)] py-5 text-center text-[11px] tracking-wide text-grey-2">
        © {new Date().getFullYear()} {site.brand}. Realismo · Black & Grey ·
        Cover-up.
      </div>
    </footer>
  );
}
