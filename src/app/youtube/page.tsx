import type { Metadata } from "next";
import { WhatsAppButton } from "@/components/CourseCard";
import {
  generalWhatsappMessage,
  site,
  whatsappHref,
} from "@/content/site";

export const metadata: Metadata = {
  title: "YouTube",
  description:
    "Videos de Julio Canales sobre técnica de tatuaje y contenido de la academia.",
};

export default function YoutubePage() {
  return (
    <div className="ink-noise pt-28">
      <div className="mx-auto max-w-6xl px-5 pb-24 sm:px-8">
        <header className="mb-14 flex flex-wrap items-end justify-between gap-6">
          <div className="max-w-2xl">
            <h1 className="font-display text-5xl tracking-wide text-paper sm:text-6xl">
              YouTube
            </h1>
            <p className="mt-5 text-lg leading-relaxed text-paper-muted">
              Mira el canal y conoce el estilo de enseñanza antes de elegir un
              bundle.
            </p>
          </div>
          <a
            href={site.youtube.channelUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="border border-paper/25 px-5 py-3 text-sm tracking-wide text-paper transition hover:border-ember hover:text-ember"
          >
            {site.youtube.channelLabel}
          </a>
        </header>

        <div className="grid gap-10">
          {site.youtube.videos.map((video, index) => (
            <article
              key={`${video.id}-${index}`}
              className="grid gap-6 border-t border-paper/10 pt-10 lg:grid-cols-[1.4fr_1fr]"
            >
              <div className="aspect-video overflow-hidden bg-ink-edge">
                <iframe
                  className="h-full w-full"
                  src={`https://www.youtube.com/embed/${video.id}`}
                  title={video.title}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  allowFullScreen
                  loading="lazy"
                />
              </div>
              <div className="flex flex-col justify-center">
                <h2 className="font-display text-3xl tracking-wide text-paper">
                  {video.title}
                </h2>
                <p className="mt-4 text-paper-muted">{video.description}</p>
              </div>
            </article>
          ))}
        </div>

        <section className="mt-16 flex flex-col items-start gap-6 border-t border-paper/10 pt-12 sm:flex-row sm:items-center sm:justify-between">
          <p className="max-w-md text-paper-muted">
            ¿Te gusta el contenido? Escríbele a Julio para armar tu course bundle.
          </p>
          <WhatsAppButton href={whatsappHref(generalWhatsappMessage())}>
            {site.whatsapp.label}
          </WhatsAppButton>
        </section>
      </div>
    </div>
  );
}
