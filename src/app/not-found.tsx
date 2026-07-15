import Link from "next/link";

export default function NotFound() {
  return (
    <div className="ink-noise flex min-h-[70vh] flex-col items-center justify-center px-5 pt-28 text-center">
      <h1 className="font-display text-5xl tracking-wide text-paper">
        Página no encontrada
      </h1>
      <p className="mt-4 text-paper-muted">
        El enlace no existe o el curso fue movido.
      </p>
      <Link
        href="/"
        className="mt-8 border border-paper/25 px-6 py-3 text-sm tracking-wide text-paper hover:border-ember hover:text-ember"
      >
        Volver al inicio
      </Link>
    </div>
  );
}
