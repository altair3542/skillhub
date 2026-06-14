import { Link } from "react-router";

function CourseCard({ course }) {
  return (
    <article className="course-card">
      <span className="tag">{course.category}</span>

      <h2>{course.title}</h2>

      <p>{course.description}</p>

      <div className="course-info">
        <span>Nivel: {course.level}</span>
        <span>Duración: {course.duration}</span>
        <span>Estudiantes: {course.students}</span>
        <span>Calificación: {course.rating}</span>
      </div>

      <Link to={`/courses/${course.id}`} className="button secondary">
        Ver detalle
      </Link>
    </article>
  );
}

export default CourseCard;
