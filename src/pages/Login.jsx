import { useState } from "react";
import { useForm } from "react-hook-form";
import { Link, useNavigate } from "react-router-dom";
import Swal from "sweetalert2";
import { loginUsuario } from "../auth";

export default function Login() {
  const { register, handleSubmit } = useForm();
  const navigate = useNavigate();
  const [cargando, setCargando] = useState(false);

  const recordarReglas = (motivo) => {
    Swal.fire({
      icon: "error",
      title: "Error al iniciar sesión",
      html: `
        <p class="mb-2">${motivo}</p>
        <div class="text-start small bg-light p-3 rounded border">
          <b>Recuerda que tu contraseña debe cumplir con:</b><br/>
          • Más de 8 caracteres<br/>
          • Al menos una mayúscula (A-Z)<br/>
          • Al menos un número (0-9)<br/>
          • Al menos un carácter especial (!@#$%...)
        </div>
      `
    });
  };

  const camposVacios = (errores) => {
    let mensaje = "No escribiste tu usuario ni tu contraseña.";
    if (errores.nombre && !errores.password) {
      mensaje = "No escribiste tu usuario.";
    } else if (!errores.nombre && errores.password) {
      mensaje = "No escribiste tu contraseña.";
    }

    recordarReglas(mensaje);
  };

  const entrar = async (datos) => {
    if (!datos.nombre?.trim() || !datos.password?.trim()) {
      camposVacios({
        nombre: !datos.nombre?.trim(),
        password: !datos.password?.trim()
      });
      return;
    }

    setCargando(true);
    try {
      const res = await loginUsuario(datos);
      setCargando(false);

      if (res.ok && res.usuario) {
        localStorage.setItem("usuario", JSON.stringify(res.usuario));

        await Swal.fire({
          icon: "success",
          title: `¡Bienvenido, ${res.usuario.nombre}!`,
          confirmButtonText: "Entrar"
        });

        navigate("/");
        window.location.reload();
      } else {
        recordarReglas(res.mensaje || "Usuario o contraseña incorrectos.");
      }
    } catch {
      setCargando(false);
      recordarReglas("No se pudo conectar con el servidor para verificar tu cuenta.");
    }
  };

  return (
    <div className="min-vh-100 d-flex align-items-center justify-content-center bg-light p-3">
      <div className="card shadow border-0 rounded-4 p-4" style={{ maxWidth: "420px", width: "100%" }}>
        <h3 className="text-center fw-bold text-primary mb-1">Iniciar Sesión</h3>
        <p className="text-center text-muted small mb-4">Ingresa tu usuario y contraseña</p>

        <form onSubmit={handleSubmit(entrar, camposVacios)} noValidate>
          <div className="mb-3">
            <label className="form-label fw-semibold">Usuario</label>
            <input
              type="text"
              className="form-control form-control-lg"
              placeholder="Tu usuario"
              {...register("nombre", { required: true })}
            />
          </div>

          <div className="mb-4">
            <label className="form-label fw-semibold">Contraseña</label>
            <input
              type="password"
              className="form-control form-control-lg"
              placeholder="••••••••"
              {...register("password", { required: true })}
            />
          </div>

          <button type="submit" className="btn btn-primary btn-lg w-100 fw-semibold mb-2" disabled={cargando}>
            {cargando ? "Verificando..." : "Iniciar Sesion"}
          </button>

          <Link to="/registro" className="btn btn-outline-primary w-100">
            Registrarse
          </Link>
        </form>
      </div>
    </div>
  );
}