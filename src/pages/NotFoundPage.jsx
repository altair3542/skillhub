import { Link } from "react-router";

function NotFoundPage() {
  return (
    <section className="page not-found">
      <h1>404</h1>

      <h2>Página no encontrada</h2>

      <p>
        La ruta que intentas visitar no existe dentro de SkillHub.
      </p>

      <Link to="/" className="button">
        Volver al inicio
      </Link>
    </section>
  );
}

export default NotFoundPage;
