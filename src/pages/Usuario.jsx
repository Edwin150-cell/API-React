import { useParams, NavLink } from "react-router-dom";
import { useEffect, useState } from "react";
import { obtenerUsuarios } from "../auth";

const Usuario = () => {
    const { nombre } = useParams();
    const [lista, setLista] = useState([]);

    useEffect(() => {
        obtenerUsuarios().then((res) => {
            if (res.ok) setLista(res.usuarios);
        });
    }, []);

    return (
        <div className="container mt-4">
            <h2>Perfil de: {nombre}</h2>
            <hr />
            <h5>Usuarios registrados en MariaDB:</h5>
            <ul className="list-group mb-3">
                {lista.map((u) => (
                    <li key={u.id} className="list-group-item">
                        {u.nombre} - {u.email}
                    </li>
                ))}
            </ul>
            <NavLink to="/" className="btn btn-primary">Volver a Home</NavLink>
        </div>
    );
};
export default Usuario;