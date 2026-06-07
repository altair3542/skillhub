import { useNavigate } from "react-router";

function LoginPage() {
  const navigate = useNavigate();

  function handleLogin(event) {
    event.preventDefault();

    navigate("/dashboard");
  }

  return (
    <section className="page">
      <h1>Iniciar sesión</h1>

      <p>
        Este formulario simula el ingreso de un usuario. Más adelante podremos
        conectarlo con una lógica de autenticación.
      </p>

      <form className="form" onSubmit={handleLogin}>
        <label>
          Correo electrónico
          <input type="email" placeholder="usuario@email.com" />
        </label>

        <label>
          Contraseña
          <input type="password" placeholder="********" />
        </label>

        <button className="button" type="submit">
          Entrar
        </button>
      </form>
    </section>
  );
}

export default LoginPage;
