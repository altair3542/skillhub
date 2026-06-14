function CourseFilters({
  searchTerm,
  selectedCategory,
  selectedLevel,
  onSearchChange,
  onCategoryChange,
  onLevelChange,
  onClearFilters,
}) {
  return (
    <section className="filters-card">
      <div className="filter-group">
        <label htmlFor="search">Buscar curso</label>
        <input
          id="search"
          type="text"
          placeholder="Ej: React, APIs, JavaScript..."
          value={searchTerm}
          onChange={(event) => onSearchChange(event.target.value)}
        />
      </div>

      <div className="filter-group">
        <label htmlFor="category">Categoría</label>
        <select
          id="category"
          value={selectedCategory}
          onChange={(event) => onCategoryChange(event.target.value)}
        >
          <option value="">Todas</option>
          <option value="Accesibilidad">Accesibilidad</option>
          <option value="APIs">APIs</option>
          <option value="Arquitectura">Arquitectura</option>
          <option value="Backend">Backend</option>
          <option value="Bases de datos">Bases de datos</option>
          <option value="Carrera">Carrera</option>
          <option value="Cloud">Cloud</option>
          <option value="Data">Data</option>
          <option value="DevOps">DevOps</option>
          <option value="Frontend">Frontend</option>
          <option value="Herramientas">Herramientas</option>
          <option value="JavaScript">JavaScript</option>
          <option value="Performance">Performance</option>
          <option value="Productividad">Productividad</option>
          <option value="React">React</option>
          <option value="Seguridad">Seguridad</option>
          <option value="Testing">Testing</option>
          <option value="TypeScript">TypeScript</option>
          <option value="UI">UI</option>
          <option value="UX">UX</option>
        </select>
      </div>

      <div className="filter-group">
        <label htmlFor="level">Nivel</label>
        <select
          id="level"
          value={selectedLevel}
          onChange={(event) => onLevelChange(event.target.value)}
        >
          <option value="">Todos</option>
          <option value="Básico">Básico</option>
          <option value="Básico - Intermedio">Básico - Intermedio</option>
          <option value="Intermedio">Intermedio</option>
          <option value="Avanzado">Avanzado</option>
        </select>
      </div>

      <button className="button secondary" onClick={onClearFilters}>
        Limpiar filtros
      </button>
    </section>
  );
}

export default CourseFilters;
