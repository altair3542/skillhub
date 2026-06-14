import { useMemo, useState } from "react";

import useCourses from "../hooks/useCourses";

import CourseCard from "../components/CourseCard";
import CourseFilters from "../components/CourseFilters";
import LoadingState from "../components/LoadingState";
import ErrorState from "../components/ErrorState";
import EmptyState from "../components/EmptyState";

function CoursesPage() {
  const { courses, isLoading, error, refetchCourses } = useCourses();

  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("");
  const [selectedLevel, setSelectedLevel] = useState("");

  const filteredCourses = useMemo(() => {
    return courses.filter((course) => {
      const normalizedTitle = course.title.toLowerCase();
      const normalizedDescription = course.description.toLowerCase();
      const normalizedSearch = searchTerm.toLowerCase();

      const matchesSearch =
        normalizedTitle.includes(normalizedSearch) ||
        normalizedDescription.includes(normalizedSearch);

      const matchesCategory = selectedCategory
        ? course.category === selectedCategory
        : true;

      const matchesLevel = selectedLevel
        ? course.level === selectedLevel
        : true;

      return matchesSearch && matchesCategory && matchesLevel;
    });
  }, [courses, searchTerm, selectedCategory, selectedLevel]);

  function handleClearFilters() {
    setSearchTerm("");
    setSelectedCategory("");
    setSelectedLevel("");
  }

  if (isLoading) {
    return (
      <section className="page">
        <LoadingState message="Cargando cursos disponibles..." />
      </section>
    );
  }

  if (error) {
    return (
      <section className="page">
        <ErrorState message={error} onRetry={refetchCourses} />
      </section>
    );
  }

  return (
    <section className="page">
      <h1>Cursos disponibles</h1>

      <p>
        Explora nuestra selección de cursos diseñados para fortalecer tus
        habilidades como desarrollador frontend.
      </p>

      <CourseFilters
        searchTerm={searchTerm}
        selectedCategory={selectedCategory}
        selectedLevel={selectedLevel}
        onSearchChange={setSearchTerm}
        onCategoryChange={setSelectedCategory}
        onLevelChange={setSelectedLevel}
        onClearFilters={handleClearFilters}
      />

      <p className="results-count">
        Resultados encontrados: {filteredCourses.length}
      </p>

      {filteredCourses.length === 0 ? (
        <EmptyState message="No encontramos cursos con los filtros seleccionados." />
      ) : (
        <div className="courses-grid">
          {filteredCourses.map((course) => (
            <CourseCard key={course.id} course={course} />
          ))}
        </div>
      )}
    </section>
  );
}

export default CoursesPage;
