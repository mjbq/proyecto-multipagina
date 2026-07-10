import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <nav className="navbar-inacap">
        <div className="navbar-links">
            <Link to="/" className="nav-link">Inicio</Link>
            <Link to="/pagina1" className="nav-link">Página 1</Link>
            <Link to="/pagina2" className="nav-link">Página 2</Link>
            <Link to="/pagina3" className="nav-link">Página 3</Link>
            <Link to="/listado" className="nav-link">Listado</Link>
        </div>
    </nav>
  )
}