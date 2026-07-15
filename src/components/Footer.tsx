import Link from "next/link";
import {
  generalWhatsappMessage,
  site,
  whatsappHref,
} from "@/content/site";

export function Footer() {
  return (
    <footer className="mt-auto border-t border-paper/10 bg-ink-soft">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-14 sm:px-8 md:grid-cols-[1.2fr_1fr_1fr]">
        <div>
          <p className="font-display text-3xl tracking-wide text-paper">
            {site.brand}
          </p>
          <p className="mt-3 max-w-sm text-sm leading-relaxed text-paper-muted">
            {site.tagline}. Compra directa por WhatsApp con pago a billetera o
            transferencia.
          </p>
        </div>

        <div>
          <p className="mb-4 text-xs tracking-[0.18em] uppercase text-paper-muted">
            Navegar
          </p>
          <ul className="space-y-3 text-sm text-paper/85">
            <li>
              <Link href="/cursos" className="hover:text-ember">
                Cursos
              </Link>
            </li>
            <li>
              <Link href="/como-comprar" className="hover:text-ember">
                Cómo comprar
              </Link>
            </li>
            <li>
              <Link href="/youtube" className="hover:text-ember">
                YouTube
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <p className="mb-4 text-xs tracking-[0.18em] uppercase text-paper-muted">
            Contacto
          </p>
          <ul className="space-y-3 text-sm text-paper/85">
            <li>
              <a
                href={whatsappHref(generalWhatsappMessage())}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-ember"
              >
                WhatsApp
              </a>
            </li>
            <li>
              <a
                href={site.socials.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-ember"
              >
                Instagram
              </a>
            </li>
            <li>
              <a
                href={site.socials.youtube}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-ember"
              >
                YouTube
              </a>
            </li>
            <li>
              <a
                href={site.socials.academy}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-ember"
              >
                Academia
              </a>
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t border-paper/10 px-5 py-5 text-center text-xs text-paper-muted sm:px-8">
        © {new Date().getFullYear()} {site.brand}. Cursos online de tatuaje.
      </div>
    </footer>
  );
}
