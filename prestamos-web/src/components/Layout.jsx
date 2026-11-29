import { useState } from "react";
import { NavLink, Outlet, useNavigate } from "react-router-dom";
import { FiHome, FiLogOut, FiMenu, FiChevronDown } from "react-icons/fi";
import { obtenerSesion, cerrarSesion } from "../auth";
import menu from "../menu";
import "./Layout.css";

function Layout() {
  const [colapsado, setColapsado] = useState(false);
  const [abierto, setAbierto] = useState("mantenimientos");
  const navigate = useNavigate();
  const sesion = obtenerSesion();

  const alternar = (clave) => {
    if (colapsado) {
      setColapsado(false);
      setAbierto(clave);
    } else {
      setAbierto(abierto === clave ? "" : clave);
    }
  };

  const salir = () => {
    cerrarSesion();
    navigate("/login");
  };

  return (
    <div className={`layout ${colapsado ? "colapsado" : ""}`}>
      <aside className="menu">
        <div className="menu-cabecera">
          <button
            className="menu-boton"
            onClick={() => setColapsado(!colapsado)}
            title="Mostrar u ocultar el menú"
          >
            <FiMenu />
          </button>
          <span className="menu-titulo">Préstamos</span>
        </div>

        <nav className="menu-lista">
          <NavLink to="/" end className="menu-item">
            <FiHome />
            <span>Inicio</span>
          </NavLink>

          {menu.map((grupo) => {
            const Icono = grupo.icono;
            return (
              <div key={grupo.clave}>
                <button
                  className="menu-item"
                  onClick={() => alternar(grupo.clave)}
                >
                  <Icono />
                  <span>{grupo.titulo}</span>
                  <FiChevronDown
                    className={`flecha ${abierto === grupo.clave ? "abierta" : ""}`}
                  />
                </button>

                {abierto === grupo.clave && !colapsado && (
                  <div className="submenu">
                    {grupo.items.map((item) => (
                      <NavLink
                        key={item.ruta}
                        to={item.ruta}
                        className="submenu-item"
                      >
                        {item.titulo}
                      </NavLink>
                    ))}
                  </div>
                )}
              </div>
            );
          })}
        </nav>

        <div className="menu-pie">
          <div className="menu-usuario">{sesion?.nombre}</div>
          <button className="menu-item" onClick={salir}>
            <FiLogOut />
            <span>Cerrar sesión</span>
          </button>
        </div>
      </aside>

      <main className="contenido">
        <Outlet />
      </main>
    </div>
  );
}

export default Layout;
