import { NavLink } from "react-router-dom";

const Error = () => {
    return (
        <div className="container text-center mt-5">
            <h1 className="display-1">404</h1>
            <p className="lead">La pagina que buscas no existe.</p>
            <NavLink to="/" className="btn btn-primary">Ir al inicio</NavLink>
        </div>
    );
};
export default Error;