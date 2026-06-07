import { Link, useParams, useNavigate } from "react-router";
import { courses } from "../data/courses";

function CourseDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();

  const course = courses.find((course) => course.id === Number(id));

  if (!course) {
    return (
      <section className="page">
        <h1>Curso no encontrado</h1>

        <p>
          El curso que estás buscando no existe o ya no se encuentra disponible.
        </p>

        <button className="button" onClick={() => navigate("/courses")}>
          Volver a cursos
        </button>
      </section>
    );
  }

  return (
    <section className="page">
      <Link to="/courses" className="back-link">
        ← Volver a cursos
      </Link>

      <article className="detail-card">
        <span className="tag">{course.category}</span>

        <h1>{course.title}</h1>

        <p>{course.description}</p>

        <ul>
          <li>
            <strong>Nivel:</strong> {course.level}
          </li>
          <li>
            <strong>Duración:</strong> {course.duration}
          </li>
        </ul>

        <button className="button" onClick={() => navigate("/favorites")}>
          Simular agregar a favoritos
        </button>
      </article>
    </section>
  );
}

export default CourseDetailPage;
