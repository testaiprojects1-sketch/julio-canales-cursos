import Link from "next/link";
import {
  courseWhatsappMessage,
  formatClp,
  whatsappHref,
  type CourseBundle,
} from "@/content/site";

type ButtonProps = {
  href: string;
  children: React.ReactNode;
  className?: string;
  variant?: "ghost" | "fill";
  external?: boolean;
};

export function CtaLink({
  href,
  children,
  className = "",
  variant = "ghost",
  external = false,
}: ButtonProps) {
  const classes = `cta ${variant === "fill" ? "cta-fill" : ""} ${className}`;
  if (external) {
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className={classes}
      >
        {children}
        <span aria-hidden>→</span>
      </a>
    );
  }
  return (
    <Link href={href} className={classes}>
      {children}
      <span aria-hidden>→</span>
    </Link>
  );
}

export function WhatsAppButton({
  href,
  children,
  className = "",
  variant = "fill",
}: Omit<ButtonProps, "external">) {
  return (
    <CtaLink href={href} className={className} variant={variant} external>
      {children}
    </CtaLink>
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
    <article className="group flex h-full flex-col border border-line bg-black-3 transition duration-500 hover:border-accent/50">
      <div className="relative flex aspect-[4/3] items-end border-b border-line bg-black-2 p-6">
        <div
          className="pointer-events-none absolute inset-0 opacity-40"
          style={{
            backgroundImage:
              "repeating-linear-gradient(135deg, transparent 0 22px, rgba(255,255,255,0.012) 22px 23px)",
          }}
          aria-hidden
        />
        <div className="relative">
          <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-accent">
            {course.durationLabel}
          </p>
          <h3 className="mt-3 font-display text-3xl font-extrabold leading-none tracking-tight text-paper sm:text-4xl">
            <Link
              href={`/cursos/${course.slug}`}
              className="transition-colors group-hover:text-accent"
            >
              {course.title}
            </Link>
          </h3>
        </div>
      </div>
      <div className="flex flex-1 flex-col p-6 sm:p-7">
        <p className="text-sm leading-relaxed text-grey-3">
          {course.shortDescription}
        </p>
        <p className="mt-6 font-display text-2xl italic text-paper">
          {formatClp(course.priceClp)}
        </p>
        <ul className="mt-5 space-y-2 text-sm text-grey-3">
          {course.highlights.slice(0, 3).map((item) => (
            <li key={item} className="flex gap-3">
              <span className="mt-[0.55em] h-px w-3 shrink-0 bg-accent" aria-hidden />
              <span>{item}</span>
            </li>
          ))}
        </ul>
        <div className="mt-auto flex flex-wrap items-center gap-4 pt-8">
          <CourseWhatsAppCta course={course} />
          <Link
            href={`/cursos/${course.slug}`}
            className="text-[11px] font-semibold uppercase tracking-[0.22em] text-grey-2 transition hover:text-paper"
          >
            Ver más
          </Link>
        </div>
      </div>
    </article>
  );
}
