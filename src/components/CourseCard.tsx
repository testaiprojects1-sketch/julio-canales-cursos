import Link from "next/link";
import {
  courseWhatsappMessage,
  formatClp,
  whatsappHref,
  type CourseBundle,
} from "@/content/site";

type WhatsAppButtonProps = {
  href?: string;
  children: React.ReactNode;
  className?: string;
  variant?: "primary" | "ghost";
};

export function WhatsAppButton({
  href,
  children,
  className = "",
  variant = "primary",
}: WhatsAppButtonProps) {
  const base =
    "inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-medium tracking-wide transition duration-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ember";

  const styles =
    variant === "primary"
      ? "bg-ember text-ink hover:bg-ember-deep hover:text-paper"
      : "border border-paper/25 text-paper hover:border-ember hover:text-ember";

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={`${base} ${styles} ${className}`}
    >
      {children}
    </a>
  );
}

export function CourseWhatsAppCta({ course }: { course: CourseBundle }) {
  return (
    <WhatsAppButton href={whatsappHref(courseWhatsappMessage(course))}>
      Quiero este curso
    </WhatsAppButton>
  );
}

export function CourseCard({ course }: { course: CourseBundle }) {
  return (
    <article className="group flex flex-col border-t border-paper/15 pt-8 transition duration-500 hover:border-ember/60">
      <div className="mb-4 flex items-baseline justify-between gap-4">
        <h3 className="font-display text-3xl tracking-wide text-paper sm:text-4xl">
          <Link
            href={`/cursos/${course.slug}`}
            className="transition-colors hover:text-ember"
          >
            {course.title}
          </Link>
        </h3>
        <p className="shrink-0 font-display text-xl text-ember sm:text-2xl">
          {formatClp(course.priceClp)}
        </p>
      </div>
      <p className="mb-6 max-w-prose text-base leading-relaxed text-paper-muted">
        {course.shortDescription}
      </p>
      <ul className="mb-8 space-y-2 text-sm text-paper/80">
        {course.highlights.map((item) => (
          <li key={item} className="flex gap-3">
            <span className="mt-2 h-px w-4 shrink-0 bg-ember" aria-hidden />
            <span>{item}</span>
          </li>
        ))}
      </ul>
      <div className="mt-auto flex flex-wrap items-center gap-4">
        <CourseWhatsAppCta course={course} />
        <Link
          href={`/cursos/${course.slug}`}
          className="text-sm tracking-wide text-paper-muted underline-offset-4 transition hover:text-paper hover:underline"
        >
          Ver detalle
        </Link>
      </div>
    </article>
  );
}
