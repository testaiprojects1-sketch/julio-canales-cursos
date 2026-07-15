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
    <div className="bg-ink pt-28">
      <div className="mx-auto max-w-[1640px] px-[clamp(20px,5vw,88px)] pb-24">
        <header className="mb-16 max-w-2xl">
          <p className="kicker">Proceso</p>
          <h1 className="sec-title mt-4">
            Cómo <em>comprar</em>
          </h1>
          <p className="mt-6 text-lg leading-relaxed text-grey-3">
            Sin pasarelas internacionales ni cuotas altas. Coordinas con Julio
            por WhatsApp y pagas a su{" "}
            {site.payment.methodLabel.toLowerCase()}.
          </p>
        </header>

        <ol className="grid gap-px bg-line md:grid-cols-2">
          {site.purchaseSteps.map((step, index) => (
            <li key={step.title} className="bg-black-2 p-8 sm:p-10">
              <p className="font-display text-4xl text-accent">
                {String(index + 1).padStart(2, "0")}
              </p>
              <h2 className="mt-4 font-display text-3xl font-extrabold tracking-tight text-paper">
                {step.title}
              </h2>
              <p className="mt-3 text-grey-3">{step.body}</p>
            </li>
          ))}
        </ol>

        <section className="mt-16 border border-line bg-black-3 p-8 sm:p-10">
          <h2 className="font-display text-3xl font-extrabold tracking-tight text-paper">
            Pago
          </h2>
          <p className="mt-4 max-w-2xl text-grey-3">{site.payment.note}</p>
          <p className="mt-4 max-w-2xl text-sm text-grey-2">
            Método: {site.payment.methodLabel}. Los datos exactos te los envía
            Julio al confirmar tu curso.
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
