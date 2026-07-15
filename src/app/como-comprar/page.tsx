import type { Metadata } from "next";
import { WhatsAppButton } from "@/components/CourseCard";
import {
  generalWhatsappMessage,
  site,
  whatsappHref,
} from "@/content/site";

export const metadata: Metadata = {
  title: "Cómo comprar",
  description:
    "Compra cursos de Julio Canales por WhatsApp y paga a su billetera electrónica o transferencia.",
};

export default function ComoComprarPage() {
  return (
    <div className="ink-noise pt-28">
      <div className="mx-auto max-w-6xl px-5 pb-24 sm:px-8">
        <header className="mb-16 max-w-2xl">
          <h1 className="font-display text-5xl tracking-wide text-paper sm:text-6xl">
            Cómo comprar
          </h1>
          <p className="mt-5 text-lg leading-relaxed text-paper-muted">
            Sin pasarelas internacionales ni cuotas altas. Coordinas con Julio
            por WhatsApp y pagas a su{" "}
            {site.payment.methodLabel.toLowerCase()}.
          </p>
        </header>

        <ol className="grid gap-10 md:grid-cols-2">
          {site.purchaseSteps.map((step, index) => (
            <li
              key={step.title}
              className="border-t border-paper/15 pt-8"
            >
              <p className="font-display text-4xl text-ember">
                {String(index + 1).padStart(2, "0")}
              </p>
              <h2 className="mt-4 font-display text-3xl tracking-wide text-paper">
                {step.title}
              </h2>
              <p className="mt-3 text-paper-muted">{step.body}</p>
            </li>
          ))}
        </ol>

        <section className="mt-16 border border-paper/10 bg-ink-soft p-8 sm:p-10">
          <h2 className="font-display text-3xl tracking-wide text-paper">
            Pago
          </h2>
          <p className="mt-4 max-w-2xl text-paper-muted">{site.payment.note}</p>
          <p className="mt-4 max-w-2xl text-sm text-paper-muted">
            Método: {site.payment.methodLabel}. Los datos exactos (nombre,
            RUT, número de cuenta o app) te los envía Julio al confirmar tu
            curso.
          </p>
          <div className="mt-8">
            <WhatsAppButton href={whatsappHref(generalWhatsappMessage())}>
              {site.whatsapp.label}
            </WhatsAppButton>
          </div>
        </section>
      </div>
    </div>
  );
}
