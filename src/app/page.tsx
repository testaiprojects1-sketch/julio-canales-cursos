import Image from "next/image";
import Link from "next/link";
import { CourseCard, WhatsAppButton } from "@/components/CourseCard";
import {
  featuredCourses,
  generalWhatsappMessage,
  site,
  whatsappHref,
} from "@/content/site";

export default function HomePage() {
  const featured = featuredCourses();

  return (
    <>
      <section className="relative min-h-[100svh] overflow-hidden ink-noise ink-grain">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(11,10,9,0.2)_1px,transparent_1px),linear-gradient(to_bottom,rgba(11,10,9,0.2)_1px,transparent_1px)] bg-[size:48px_48px] opacity-40" />
        <div className="relative mx-auto flex min-h-[100svh] max-w-6xl flex-col justify-end px-5 pb-16 pt-28 sm:px-8 sm:pb-20">
          <p className="animate-fade mb-4 text-xs tracking-[0.28em] uppercase text-paper-muted">
            Cursos online · Chile
          </p>
          <h1 className="animate-rise font-display text-[clamp(3.5rem,14vw,8.5rem)] leading-[0.9] tracking-[0.02em] text-paper">
            {site.brand}
          </h1>
          <p className="animate-rise-delay mt-6 max-w-xl text-lg leading-relaxed text-paper-muted sm:text-xl">
            Bundles de cursos para perfeccionar tu técnica de tatuaje. Compra
            directa por WhatsApp, pago a billetera o transferencia.
          </p>
          <div className="animate-rise-delay mt-10 flex flex-wrap gap-4">
            <Link
              href="/cursos"
              className="inline-flex items-center justify-center bg-paper px-6 py-3 text-sm font-medium tracking-wide text-ink transition hover:bg-ember hover:text-paper"
            >
              Ver cursos
            </Link>
            <WhatsAppButton
              href={whatsappHref(generalWhatsappMessage())}
              variant="ghost"
            >
              {site.whatsapp.label}
            </WhatsAppButton>
          </div>
        </div>
      </section>

      <section className="border-t border-paper/10 bg-ink px-5 py-20 sm:px-8 sm:py-28">
        <div className="mx-auto max-w-6xl">
          <div className="max-w-2xl">
            <h2 className="font-display text-4xl tracking-wide text-paper sm:text-5xl">
              El oficio, sin atajos
            </h2>
            <p className="mt-5 text-base leading-relaxed text-paper-muted sm:text-lg">
              Julio Canales comparte su método de práctica estructurada para
              lograr trazos más precisos y naturales. Estos bundles están pensados
              para quienes quieren estudiar en serio, desde donde estén.
            </p>
          </div>
        </div>
      </section>

      <section className="border-t border-paper/10 bg-ink-soft px-5 py-20 sm:px-8 sm:py-28">
        <div className="mx-auto max-w-6xl">
          <div className="mb-14 flex flex-wrap items-end justify-between gap-6">
            <h2 className="font-display text-4xl tracking-wide text-paper sm:text-5xl">
              Bundles destacados
            </h2>
            <Link
              href="/cursos"
              className="text-sm tracking-wide text-paper-muted underline-offset-4 hover:text-paper hover:underline"
            >
              Ver todos
            </Link>
          </div>
          <div className="grid gap-12 md:grid-cols-2">
            {featured.map((course) => (
              <CourseCard key={course.slug} course={course} />
            ))}
          </div>
        </div>
      </section>

      <section className="border-t border-paper/10 bg-ink px-5 py-20 sm:px-8 sm:py-28">
        <div className="mx-auto max-w-6xl">
          <div className="mb-10 flex flex-wrap items-end justify-between gap-6">
            <div>
              <h2 className="font-display text-4xl tracking-wide text-paper sm:text-5xl">
                En YouTube
              </h2>
              <p className="mt-4 max-w-lg text-paper-muted">
                Contenido abierto para conocer el estilo y la forma de enseñar de
                Julio.
              </p>
            </div>
            <Link
              href="/youtube"
              className="text-sm tracking-wide text-ember hover:underline"
            >
              Ver más videos
            </Link>
          </div>
          <div className="grid gap-6 md:grid-cols-3">
            {site.youtube.videos.slice(0, 3).map((video) => (
              <a
                key={`${video.id}-${video.title}`}
                href={`https://www.youtube.com/watch?v=${video.id}`}
                target="_blank"
                rel="noopener noreferrer"
                className="group block overflow-hidden border border-paper/10 transition hover:border-ember/50"
              >
                <div className="relative aspect-video bg-ink-edge">
                  <Image
                    src={`https://i.ytimg.com/vi/${video.id}/hqdefault.jpg`}
                    alt={video.title}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover opacity-80 transition duration-500 group-hover:scale-[1.03] group-hover:opacity-100"
                  />
                </div>
                <div className="p-4">
                  <p className="font-display text-xl tracking-wide text-paper">
                    {video.title}
                  </p>
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>

      <section className="border-t border-paper/10 bg-ink-soft px-5 py-20 sm:px-8 sm:py-24">
        <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-8 md:flex-row md:items-center">
          <div>
            <h2 className="font-display text-4xl tracking-wide text-paper sm:text-5xl">
              ¿Listo para empezar?
            </h2>
            <p className="mt-4 max-w-md text-paper-muted">
              Escríbele a Julio. Él confirma el curso y te envía los datos de
              pago a su billetera.
            </p>
          </div>
          <div className="flex flex-wrap gap-4">
            <WhatsAppButton href={whatsappHref(generalWhatsappMessage())}>
              {site.whatsapp.label}
            </WhatsAppButton>
            <Link
              href="/como-comprar"
              className="inline-flex items-center justify-center border border-paper/25 px-6 py-3 text-sm tracking-wide text-paper transition hover:border-ember hover:text-ember"
            >
              Cómo comprar
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
