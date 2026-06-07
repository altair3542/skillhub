import { courses } from "../data/courses";
import CourseCard from "../components/CourseCard";

function CoursesPage() {
  return (
    <section className="page">
      <h1>Cursos disponibles</h1>

      <p>
        Explora nuestra selección de cursos diseñados para ayudarte a mejorar tus habilidades en desarrollo frontend. Desde conceptos básicos hasta técnicas avanzadas, tenemos algo para cada nivel.
      </p>

      <div className="courses-grid">
        {courses.map((course) => (
          <CourseCard key={course.id} course={course} />
        ))}
      </div>
    </section>
  );
}

export default CoursesPage;
