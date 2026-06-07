import { NavLink } from "react-router";

function Navbar() {
  return (
    <header className="navbar">
      <NavLink to="/" className="logo">
        SkillHub
      </NavLink>

      <nav className="nav-links">
        <NavLink
          to="/"
          end
          className={({ isActive }) => (isActive ? "active-link" : "")}
        >
          Inicio
        </NavLink>

        <NavLink
          to="/courses"
          className={({ isActive }) => (isActive ? "active-link" : "")}
        >
          Cursos
        </NavLink>

        <NavLink
          to="/favorites"
          className={({ isActive }) => (isActive ? "active-link" : "")}
        >
          Favoritos
        </NavLink>

        <NavLink
          to="/dashboard"
          className={({ isActive }) => (isActive ? "active-link" : "")}
        >
          Dashboard
        </NavLink>

        <NavLink
          to="/login"
          className={({ isActive }) => (isActive ? "active-link login-link" : "login-link")}
        >
          Login
        </NavLink>
      </nav>
    </header>
  );
}

export default Navbar;
