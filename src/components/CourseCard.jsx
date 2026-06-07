import { Link } from "react-router";

function CourseCard({ course }) {
  return (
    <article className="course-card">
      <span className="tag">{course.category}</span>

      <h2>{course.title}</h2>

      <p>{course.description}</p>

      <div className="course-info">
        <span> Nivel: {course.level}</span>
        <span>Duración: {course.duration}</span>
      </div>

      <Link to={`/courses/${course.id}`} className="button">
        Ver detalles
      </Link>
    </article>
  );
}

export default CourseCard;
