const URL = "http://localhost:3000/api";

export const loginUsuario = async (datos) => {
    const respuesta = await fetch(`${URL}/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(datos)
    });
    return await respuesta.json();
};

export const registrarUsuario = async (datos) => {
    const respuesta = await fetch(`${URL}/registro`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(datos)
    });
    return await respuesta.json();
};

export const obtenerUsuarios = async () => {
    const respuesta = await fetch(`${URL}/usuarios`);
    return await respuesta.json();
};