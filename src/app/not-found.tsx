import Link from "next/link";

export default function NotFound() {
  return (
    <div className="flex min-h-[70vh] flex-col items-center justify-center bg-ink px-5 pt-28 text-center">
      <h1 className="font-display text-5xl font-extrabold tracking-tight text-paper">
        Página no encontrada
      </h1>
      <p className="mt-4 text-grey-3">
        El enlace no existe o el curso fue movido.
      </p>
      <Link href="/" className="cta mt-8">
        Volver al inicio
        <span aria-hidden>→</span>
      </Link>
    </div>
  );
}
