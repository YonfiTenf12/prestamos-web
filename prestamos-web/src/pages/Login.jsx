import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { guardarSesion } from "../auth";
import "./Login.css";

function Login() {
  const [usuario, setUsuario] = useState("");
  const [clave, setClave] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const manejarEnvio = async (e) => {
    e.preventDefault();

    if (!usuario.trim() || !clave) {
      setError("Escribe tu usuario y tu clave");
      return;
    }

    setError("");

    try {
      const resp = await fetch("http://localhost:3001/api/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ usuario, clave }),
      });
      const datos = await resp.json();

      if (!resp.ok) {
        setError(datos.mensaje);
        return;
      }

      guardarSesion(datos);
      navigate("/");
    } catch {
      setError("No se pudo conectar con el servidor");
    }
  };

  return (
    <div className="login-fondo">
      <form className="login-caja" onSubmit={manejarEnvio}>
        <h1>Gestión de Préstamos</h1>
        <p className="login-sub">Inicia sesión para continuar</p>

        <label htmlFor="usuario">Usuario</label>
        <input
          id="usuario"
          type="text"
          value={usuario}
          onChange={(e) => setUsuario(e.target.value)}
          autoComplete="username"
        />

        <label htmlFor="clave">Clave</label>
        <input
          id="clave"
          type="password"
          value={clave}
          onChange={(e) => setClave(e.target.value)}
          autoComplete="current-password"
        />

        {error && <div className="login-error">{error}</div>}

        <button type="submit">Entrar</button>
      </form>
    </div>
  );
}

export default Login;
