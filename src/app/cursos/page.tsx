import type { Metadata } from "next";
import { CourseCard } from "@/components/CourseCard";
import { courses } from "@/content/site";

export const metadata: Metadata = {
  title: "Cursos",
  description:
    "Bundles de cursos online de tatuaje con Julio Canales. Compra directa por WhatsApp.",
};

export default function CursosPage() {
  return (
    <div className="ink-noise pt-28">
      <div className="mx-auto max-w-6xl px-5 pb-24 sm:px-8">
        <header className="mb-16 max-w-2xl">
          <h1 className="font-display text-5xl tracking-wide text-paper sm:text-6xl">
            Cursos
          </h1>
          <p className="mt-5 text-lg leading-relaxed text-paper-muted">
            Elige un bundle y escribe por WhatsApp. Julio te confirma y te envía
            los datos de su billetera o transferencia.
          </p>
        </header>
        <div className="grid gap-14 md:grid-cols-2">
          {courses.map((course) => (
            <CourseCard key={course.slug} course={course} />
          ))}
        </div>
      </div>
    </div>
  );
}
