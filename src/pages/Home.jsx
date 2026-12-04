import { NavLink } from "react-router-dom";
import Contexto from "../context/Contexto";
import { useContext } from "react";
import Swal from "sweetalert2";

const Home = () => {
    const {usuario, cerrar_sesion} = useContext(Contexto);
    const logout = () => {
        Swal.fire({
            icon: "success",
            title: "Cerrando sesion!",
            text: "Estas siendo redirigido"
        });
        cerrar_sesion();
    }
    return (
        <div className="container mt-4">
            <h1>Home</h1>
            <p>{usuario?.usuario}</p>
            <NavLink to={`/usuario/${usuario?.usuario || "invitado"}`} className="btn btn-primary me-2">Ver Perfil</NavLink>
            <button onClick={() => logout()} className="btn btn-danger">Cerrar Sesion</button>
        </div>
    )
}
export default Home;