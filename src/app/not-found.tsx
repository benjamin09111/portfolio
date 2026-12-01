import Link from "next/link";
export default function NotFound() {
  return (
    <main id="main" className="portfolio not-found">
      <p className="eyebrow">404</p>
      <h1>
        Page not found <span lang="es">Página no encontrada</span>
      </h1>
      <p className="muted">
        The page you are looking for does not exist or has moved.
      </p>
      <Link className="intro-action not-found-action" href="/">
        Back to the portfolio <span aria-hidden="true">←</span>
      </Link>
    </main>
  );
}
