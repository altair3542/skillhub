function DashboardPage() {
  return (
    <section className="page">
      <h1>Dashboard del estudiante</h1>

      <p>
        Aquí el usuario podrá ver su progreso, cursos guardados y estadísticas
        personales.
      </p>

      <div className="dashboard-grid">
        <article className="stat-card">
          <h2>4</h2>
          <p>Cursos disponibles</p>
        </article>

        <article className="stat-card">
          <h2>0</h2>
          <p>Cursos favoritos</p>
        </article>

        <article className="stat-card">
          <h2>1</h2>
          <p>Sesión iniciada simulada</p>
        </article>
      </div>
    </section>
  );
}

export default DashboardPage;
