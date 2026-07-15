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
    <div className="ink-noise pt-28">
      <article className="mx-auto max-w-6xl px-5 pb-24 sm:px-8">
        <Link
          href="/cursos"
          className="text-sm tracking-wide text-paper-muted hover:text-ember"
        >
          ← Todos los cursos
        </Link>

        <header className="mt-8 max-w-3xl border-b border-paper/10 pb-10">
          <h1 className="font-display text-5xl tracking-wide text-paper sm:text-7xl">
            {course.title}
          </h1>
          <p className="mt-4 font-display text-3xl text-ember">
            {formatClp(course.priceClp)}
          </p>
          <p className="mt-6 text-lg leading-relaxed text-paper-muted">
            {course.description}
          </p>
          <div className="mt-8">
            <CourseWhatsAppCta course={course} />
          </div>
        </header>

        <div className="mt-14 grid gap-14 md:grid-cols-2">
          <section>
            <h2 className="font-display text-3xl tracking-wide text-paper">
              Incluye
            </h2>
            <ul className="mt-6 space-y-3 text-paper/85">
              {course.highlights.map((item) => (
                <li key={item} className="flex gap-3">
                  <span className="mt-2 h-px w-5 shrink-0 bg-ember" aria-hidden />
                  {item}
                </li>
              ))}
            </ul>
          </section>

          <section>
            <h2 className="font-display text-3xl tracking-wide text-paper">
              Temario
            </h2>
            <ol className="mt-6 space-y-3 text-paper/85">
              {course.curriculum.map((item, index) => (
                <li key={item} className="flex gap-4">
                  <span className="font-display text-ember">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ol>
          </section>
        </div>

        <section className="mt-16 border-t border-paper/10 pt-12">
          <h2 className="font-display text-3xl tracking-wide text-paper">
            Preguntas frecuentes
          </h2>
          <div className="mt-8 space-y-8">
            {course.faq.map((item) => (
              <div key={item.question} className="max-w-2xl">
                <h3 className="text-base font-medium text-paper">
                  {item.question}
                </h3>
                <p className="mt-2 text-paper-muted">{item.answer}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="mt-16 border border-paper/10 bg-ink-soft p-8 sm:p-10">
          <h2 className="font-display text-3xl tracking-wide text-paper">
            Cómo pagar
          </h2>
          <p className="mt-4 max-w-2xl text-paper-muted">
            {site.payment.note} Ver el paso a paso en{" "}
            <Link href="/como-comprar" className="text-ember hover:underline">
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
