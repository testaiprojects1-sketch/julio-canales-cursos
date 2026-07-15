import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CourseWhatsAppCta } from "@/components/CourseCard";
import {
  courses,
  formatClp,
  getCourseBySlug,
  site,
} from "@/content/site";

type PageProps = {
  params: Promise<{ slug: string }>;
};

export async function generateStaticParams() {
  return courses.map((course) => ({ slug: course.slug }));
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const course = getCourseBySlug(slug);
  if (!course) return { title: "Curso" };
  return {
    title: course.title,
    description: course.shortDescription,
  };
}

export default async function CursoDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const course = getCourseBySlug(slug);
  if (!course) notFound();

  return (
    <div className="bg-ink pt-28">
      <article className="mx-auto max-w-[1640px] px-[clamp(20px,5vw,88px)] pb-24">
        <Link
          href="/cursos"
          className="text-[11px] font-semibold uppercase tracking-[0.24em] text-grey-2 hover:text-paper"
        >
          ← Todos los cursos
        </Link>

        <header className="mt-8 max-w-3xl border-b border-line pb-12">
          <p className="kicker">{course.durationLabel}</p>
          <h1 className="mt-4 font-display text-[clamp(2.8rem,7vw,5.5rem)] font-extrabold leading-[0.9] tracking-tight text-paper">
            {course.title}
          </h1>
          <p className="mt-5 font-display text-3xl italic text-accent">
            {formatClp(course.priceClp)}
          </p>
          <p className="mt-6 text-lg leading-relaxed text-grey-3">
            {course.description}
          </p>
          <div className="mt-8">
            <CourseWhatsAppCta course={course} />
          </div>
        </header>

        <div className="mt-14 grid gap-14 md:grid-cols-2">
          <section>
            <h2 className="font-display text-3xl font-extrabold tracking-tight text-paper">
              Incluye
            </h2>
            <ul className="mt-6 space-y-3 text-grey-3">
              {course.highlights.map((item) => (
                <li key={item} className="flex gap-3">
                  <span className="mt-2 h-px w-5 shrink-0 bg-accent" aria-hidden />
                  {item}
                </li>
              ))}
            </ul>
          </section>

          <section>
            <h2 className="font-display text-3xl font-extrabold tracking-tight text-paper">
              Temario
            </h2>
            <ol className="mt-6 space-y-3 text-grey-3">
              {course.curriculum.map((item, index) => (
                <li key={item} className="flex gap-4">
                  <span className="font-display text-accent">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ol>
          </section>
        </div>

        <section className="mt-16 border-t border-line pt-12">
          <h2 className="font-display text-3xl font-extrabold tracking-tight text-paper">
            Preguntas frecuentes
          </h2>
          <div className="mt-8 space-y-8">
            {course.faq.map((item) => (
              <div key={item.question} className="max-w-2xl">
                <h3 className="text-base font-medium text-paper">
                  {item.question}
                </h3>
                <p className="mt-2 text-grey-3">{item.answer}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="mt-16 border border-line bg-black-3 p-8 sm:p-10">
          <h2 className="font-display text-3xl font-extrabold tracking-tight text-paper">
            Cómo pagar
          </h2>
          <p className="mt-4 max-w-2xl text-grey-3">
            {site.payment.note} Ver el paso a paso en{" "}
            <Link href="/como-comprar" className="text-accent hover:text-paper">
              Cómo comprar
            </Link>
            .
          </p>
          <div className="mt-6">
            <CourseWhatsAppCta course={course} />
          </div>
        </section>
      </article>
    </div>
  );
}
