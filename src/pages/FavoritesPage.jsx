import { Link } from "react-router";

function FavoritesPage() {
  return (
    <section className="page">
      <h1>Mis cursos favoritos</h1>

      <p>
        En esta sección aparecerán los cursos que el usuario marque como
        favoritos.
      </p>

      <p>
        Esta funcionalidad será desarrollada más adelante usando estado global y
        persistencia local.
      </p>

      <Link to="/courses" className="button">
        Explorar cursos
      </Link>
    </section>
  );
}

export default FavoritesPage;
