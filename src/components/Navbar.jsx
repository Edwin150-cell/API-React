import { NavLink } from "react-router-dom";
import { useContext } from "react";
import Contexto from "../context/Contexto";

const Navbar = () => {
    const { usuario, cerrar_sesion } = useContext(Contexto);

    return (
        <nav className="navbar navbar-expand-lg navbar-dark bg-dark px-4">
            <NavLink className="navbar-brand" to="/">Proyecto API</NavLink>
            <div className="navbar-nav ms-auto">
                {usuario && (
                    <>
                        <NavLink className="nav-link" to="/">Home</NavLink>
                        <NavLink className="nav-link" to={`/usuario/${usuario.usuario}`}>Perfil</NavLink>
                        <button onClick={cerrar_sesion} className="btn btn-outline-danger btn-sm ms-2">Salir</button>
                    </>
                )}
            </div>
        </nav>
    );
};
export default Navbar;