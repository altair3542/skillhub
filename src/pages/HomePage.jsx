import { Link } from 'react-router';

function HomePage() {
  return (
    <section className="page">
      <h1>Bienvenido a SkillHub</h1>

      <p>
        SkillHub es una plataforma de aprendizaje donde podras explorar cursos, consultar detalles y guardar tus favoritos.
      </p>

      <Link to="/courses" className="button">
        Ver cursos Cursos
      </Link>
    </section>
  );
}

export default HomePage;
