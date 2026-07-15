import Image from "next/image";
import Link from "next/link";
import { CourseCard, CtaLink, WhatsAppButton } from "@/components/CourseCard";
import {
  courses,
  generalWhatsappMessage,
  site,
  whatsappHref,
} from "@/content/site";

export default function HomePage() {
  return (
    <>
      {/* Tattooing101-inspired hero: bold claim + trust + dual CTAs */}
      <section className="relative min-h-[100svh] border-b border-line-2 bg-ink">
        <div className="absolute inset-0 bg-[radial-gradient(90%_70%_at_80%_20%,rgba(199,184,163,0.08),transparent_55%)]" />
        <div
          className="absolute inset-0 opacity-30"
          style={{
            backgroundImage:
              "repeating-linear-gradient(135deg, transparent 0 22px, rgba(255,255,255,0.012) 22px 23px)",
          }}
          aria-hidden
        />
        <div className="relative mx-auto flex min-h-[100svh] max-w-[1640px] flex-col justify-center px-[clamp(20px,5vw,88px)] pb-16 pt-28">
          <p className="animate-fade mb-5 text-[11px] font-semibold uppercase tracking-[0.42em] text-accent">
            Únete a la escuela
          </p>
          <h1 className="animate-rise max-w-5xl font-display text-[clamp(3.5rem,12vw,9rem)] font-extrabold leading-[0.85] tracking-[-0.02em] text-paper">
            ESCUELA ONLINE<br />DE TATUAJE<br />
            <span className="italic font-display text-accent text-[clamp(2.5rem,8vw,6rem)]">
              de Julio Canales
            </span>
          </h1>
          <div className="animate-rise-delay mt-10 flex flex-wrap gap-4">
            <CtaLink href="/cursos" variant="fill">
              Ver cursos
            </CtaLink>
            <CtaLink href="/cursos" variant="ghost">
              Catálogo completo
            </CtaLink>
          </div>
          <p className="animate-rise-delay mt-6 max-w-2xl text-base leading-relaxed text-grey-3 sm:text-lg">
            Bundles con método propio · Realismo · Black &amp; Grey · Compra
            directa por WhatsApp, pago a billetera o transferencia
          </p>
          <p className="mt-16 max-w-2xl border-t border-line pt-6 text-[11px] font-semibold uppercase tracking-[0.28em] text-grey-2">
            {site.trustLine}
          </p>
        </div>
      </section>

      {/* Trust / stats strip */}
      <section className="border-b border-line bg-black-2">
        <div className="mx-auto grid max-w-[1640px] grid-cols-2 md:grid-cols-4">
          {site.stats.map((stat) => (
            <div
              key={stat.label}
              className="border-line px-[clamp(20px,4vw,48px)] py-10 md:border-r md:last:border-r-0 [&:nth-child(odd)]:border-r"
            >
              <p className="font-display text-4xl font-extrabold tracking-tight text-paper sm:text-5xl">
                {stat.value}
              </p>
              <p className="mt-3 text-[11px] font-semibold uppercase tracking-[0.24em] text-grey-2">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* YouTube block — T101 pattern */}
      <section className="border-b border-line bg-ink px-[clamp(20px,5vw,88px)] py-[clamp(80px,12vh,140px)]">
        <div className="mx-auto max-w-[1640px]">
          <div className="mb-12 flex flex-wrap items-end justify-between gap-6">
            <div className="max-w-2xl">
              <p className="kicker">Canal gratuito</p>
              <h2 className="sec-title mt-4">
                YouTube para <em>artistas</em>
              </h2>
              <p className="mt-5 text-grey-3">{site.youtube.sectionBody}</p>
            </div>
            <CtaLink href="/youtube" variant="ghost">
              {site.youtube.channelLabel}
            </CtaLink>
          </div>
          <div className="grid gap-px bg-line md:grid-cols-3">
            {site.youtube.videos.map((video, index) => (
              <a
                key={`${video.id}-${index}`}
                href={`https://www.youtube.com/watch?v=${video.id}`}
                target="_blank"
                rel="noopener noreferrer"
                className="group block bg-black-3 transition hover:bg-black-2"
              >
                <div className="relative aspect-video overflow-hidden">
                  <Image
                    src={`https://i.ytimg.com/vi/${video.id}/hqdefault.jpg`}
                    alt={video.title}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover grayscale contrast-[1.05] transition duration-700 group-hover:scale-[1.03] group-hover:grayscale-0"
                  />
                </div>
                <div className="p-5">
                  <p className="font-display text-xl italic text-paper">
                    {video.title}
                  </p>
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Popular courses */}
      <section className="border-b border-line bg-black-2 px-[clamp(20px,5vw,88px)] py-[clamp(80px,12vh,140px)]">
        <div className="mx-auto max-w-[1640px]">
          <div className="mb-12 flex flex-wrap items-end justify-between gap-6">
            <div>
              <p className="kicker">Catálogo</p>
              <h2 className="sec-title mt-4">
                Cursos <em>populares</em>
              </h2>
              <p className="mt-5 max-w-xl text-grey-3">
                Aprende a tu ritmo con el método de Julio. Elige un bundle y
                coordina la compra por WhatsApp.
              </p>
            </div>
            <CtaLink href="/cursos">Ver todos</CtaLink>
          </div>
          <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {courses.map((course) => (
              <CourseCard key={course.slug} course={course} />
            ))}
          </div>
        </div>
      </section>

      {/* Mission / craft — T101 “take craft to next level” */}
      <section className="border-b border-line bg-ink px-[clamp(20px,5vw,88px)] py-[clamp(80px,12vh,140px)]">
        <div className="mx-auto max-w-[900px] text-center">
          <p className="kicker">El oficio</p>
          <h2 className="sec-title mt-5">
            Lleva tu <em>técnica</em> al siguiente nivel
          </h2>
          <p className="mx-auto mt-8 max-w-2xl text-lg leading-relaxed text-grey-3">
            “El negro y el gris no son una limitación — son todo el rango.”
            Formación seria para artistas que quieren líneas más limpias,
            mejores valores y criterio de estudio.
          </p>
          <div className="mt-10 flex justify-center">
            <CtaLink href="/como-comprar" variant="fill">
              Cómo comprar
            </CtaLink>
          </div>
        </div>
      </section>

      {/* What you'll learn */}
      <section className="border-b border-line bg-black-2 px-[clamp(20px,5vw,88px)] py-[clamp(80px,12vh,140px)]">
        <div className="mx-auto max-w-[1640px]">
          <p className="kicker">Temario</p>
          <h2 className="sec-title mt-4">
            Qué vas a <em>aprender</em>
          </h2>
          <div className="mt-14 grid gap-px bg-line md:grid-cols-3">
            {site.learnPillars.map((pillar, index) => (
              <div key={pillar.title} className="bg-ink p-8 sm:p-10">
                <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-accent">
                  {String(index + 1).padStart(2, "0")}
                </p>
                <h3 className="mt-4 font-display text-3xl font-extrabold tracking-tight text-paper">
                  {pillar.title}
                </h3>
                <p className="mt-4 text-sm leading-relaxed text-grey-3">
                  {pillar.body}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="border-b border-line bg-ink px-[clamp(20px,5vw,88px)] py-[clamp(80px,12vh,140px)]">
        <div className="mx-auto max-w-[1640px]">
          <p className="kicker">FAQ</p>
          <h2 className="sec-title mt-4">
            Preguntas <em>frecuentes</em>
          </h2>
          <div className="mt-12 grid gap-8 md:grid-cols-2">
            {site.homeFaq.map((item) => (
              <div key={item.question} className="border-t border-line pt-6">
                <h3 className="text-base font-medium text-paper">
                  {item.question}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-grey-3">
                  {item.answer}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Community / WhatsApp CTA */}
      <section className="bg-black-2 px-[clamp(20px,5vw,88px)] py-[clamp(72px,10vh,120px)]">
        <div className="mx-auto flex max-w-[1640px] flex-col items-start justify-between gap-8 md:flex-row md:items-center">
          <div>
            <p className="kicker">Empieza hoy</p>
            <h2 className="mt-4 font-display text-4xl font-extrabold tracking-tight text-paper sm:text-5xl">
              Únete — escríbele a Julio
            </h2>
            <p className="mt-4 max-w-md text-grey-3">
              Sin pasarela internacional. Confirmas el curso por WhatsApp y
              pagas a su billetera o transferencia.
            </p>
          </div>
          <div className="flex flex-wrap gap-4">
            <WhatsAppButton href={whatsappHref(generalWhatsappMessage())}>
              {site.whatsapp.label}
            </WhatsAppButton>
            <Link
              href={site.socials.studio}
              target="_blank"
              rel="noopener noreferrer"
              className="cta"
            >
              Ver estudio
              <span aria-hidden>→</span>
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
