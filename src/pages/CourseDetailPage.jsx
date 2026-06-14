import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router";

import { getCourseById } from "../api/courseService";
import LoadingState from "../components/LoadingState";
import ErrorState from "../components/ErrorState";

function CourseDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [course, setCourse] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");

  async function loadCourseDetail() {
    try {
      setIsLoading(true);
      setError("");

      const data = await getCourseById(id);

      setCourse(data);
    } catch (error) {
      setError(error.message);
    } finally {
      setIsLoading(false);
    }
  }

  useEffect(() => {
    loadCourseDetail();
  }, [id]);

  if (isLoading) {
    return (
      <section className="page">
        <LoadingState message="Cargando detalle del curso..." />
      </section>
    );
  }

  if (error) {
    return (
      <section className="page">
        <ErrorState message={error} onRetry={loadCourseDetail} />

        <button className="button secondary" onClick={() => navigate("/courses")}>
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
          <li>
            <strong>Precio:</strong> ${course.price.toLocaleString("es-CO")}
          </li>
          <li>
            <strong>Calificación:</strong> {course.rating}
          </li>
          <li>
            <strong>Estudiantes:</strong> {course.students}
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
