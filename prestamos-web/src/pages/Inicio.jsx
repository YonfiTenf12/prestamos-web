import { Link } from "react-router-dom";
import { obtenerSesion } from "../auth";
import menu from "../menu";
import "./Inicio.css";

function Inicio() {
  const sesion = obtenerSesion();

  return (
    <div>
      <h1 className="inicio-titulo">Bienvenido, {sesion?.nombre}</h1>
      <p className="inicio-sub">¿Qué quieres hacer hoy?</p>

      <div className="tarjetas">
        {menu.map((grupo) => {
          const Icono = grupo.icono;
          return (
            <Link
              key={grupo.clave}
              to={grupo.items[0].ruta}
              className="tarjeta"
            >
              <div className="tarjeta-icono">
                <Icono />
              </div>
              <h2>{grupo.titulo}</h2>
              <p>{grupo.texto}</p>
            </Link>
          );
        })}
      </div>
    </div>
  );
}

export default Inicio;
