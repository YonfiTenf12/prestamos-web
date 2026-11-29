import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import Login from "./pages/Login";
import Inicio from "./pages/Inicio";
import Pendiente from "./pages/Pendiente";
import Layout from "./components/Layout";
import RutaProtegida from "./components/RutaProtegida";
import menu from "./menu";

const pantallas = menu.flatMap((grupo) => grupo.items);

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/login" element={<Login />} />

        <Route
          path="/"
          element={
            <RutaProtegida>
              <Layout />
            </RutaProtegida>
          }
        >
          <Route index element={<Inicio />} />

          {pantallas.map((item) => {
            const Pantalla = item.pantalla;
            return (
              <Route
                key={item.ruta}
                path={item.ruta.slice(1)}
                element={
                  Pantalla ? <Pantalla /> : <Pendiente titulo={item.titulo} />
                }
              />
            );
          })}
        </Route>

        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
