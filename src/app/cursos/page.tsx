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
    <div className="bg-ink pt-28">
      <div className="mx-auto max-w-[1640px] px-[clamp(20px,5vw,88px)] pb-24">
        <header className="mb-16 max-w-2xl">
          <p className="kicker">Catálogo</p>
          <h1 className="sec-title mt-4">
            Cursos <em>online</em>
          </h1>
          <p className="mt-6 text-lg leading-relaxed text-grey-3">
            Elige un bundle y escribe por WhatsApp. Julio confirma y envía los
            datos de su billetera o transferencia.
          </p>
        </header>
        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {courses.map((course) => (
            <CourseCard key={course.slug} course={course} />
          ))}
        </div>
      </div>
    </div>
  );
}
