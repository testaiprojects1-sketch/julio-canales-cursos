import type { Metadata } from "next";
import { CtaLink, WhatsAppButton } from "@/components/CourseCard";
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
    <div className="bg-ink pt-28">
      <div className="mx-auto max-w-[1640px] px-[clamp(20px,5vw,88px)] pb-24">
        <header className="mb-14 flex flex-wrap items-end justify-between gap-6">
          <div className="max-w-2xl">
            <p className="kicker">Gratis</p>
            <h1 className="sec-title mt-4">
              You<em>Tube</em>
            </h1>
            <p className="mt-6 text-lg leading-relaxed text-grey-3">
              {site.youtube.sectionBody}
            </p>
          </div>
          <CtaLink href={site.youtube.channelUrl} external>
            {site.youtube.channelLabel}
          </CtaLink>
        </header>

        <div className="grid gap-10">
          {site.youtube.videos.map((video, index) => (
            <article
              key={`${video.id}-${index}`}
              className="grid gap-6 border-t border-line pt-10 lg:grid-cols-[1.4fr_1fr]"
            >
              <div className="aspect-video overflow-hidden border border-line bg-black-3">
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
                <h2 className="font-display text-3xl italic text-paper">
                  {video.title}
                </h2>
                <p className="mt-4 text-grey-3">{video.description}</p>
              </div>
            </article>
          ))}
        </div>

        <section className="mt-16 flex flex-col items-start gap-6 border-t border-line pt-12 sm:flex-row sm:items-center sm:justify-between">
          <p className="max-w-md text-grey-3">
            ¿Te gusta el contenido? Escríbele a Julio para armar tu course
            bundle.
          </p>
          <WhatsAppButton href={whatsappHref(generalWhatsappMessage())}>
            {site.whatsapp.label}
          </WhatsAppButton>
        </section>
      </div>
    </div>
  );
}
