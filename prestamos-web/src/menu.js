import { FiSettings, FiDollarSign, FiSearch, FiFileText } from "react-icons/fi";

const menu = [
  {
    clave: "mantenimientos",
    titulo: "Mantenimientos",
    texto: "Usuarios, clientes, garantes y catálogos del sistema",
    icono: FiSettings,
    items: [
      { titulo: "Usuarios", ruta: "/mantenimientos/usuarios" },
      { titulo: "Clientes y garantes", ruta: "/mantenimientos/clientes" },
      { titulo: "Tipos de préstamo", ruta: "/mantenimientos/tipos-prestamo" },
      { titulo: "Tipos de documento", ruta: "/mantenimientos/tipos-documento" },
      { titulo: "Nacionalidades", ruta: "/mantenimientos/nacionalidades" },
      { titulo: "Tipos de plazo", ruta: "/mantenimientos/tipos-plazo" },
      {
        titulo: "Tipos de amortización",
        ruta: "/mantenimientos/tipos-amortizacion",
      },
    ],
  },
  {
    clave: "procesos",
    titulo: "Procesos",
    texto: "Abrir préstamos, cobrar cuotas y renovar",
    icono: FiDollarSign,
    items: [
      { titulo: "Apertura de préstamos", ruta: "/procesos/apertura" },
      { titulo: "Recibo de ingresos", ruta: "/procesos/recibos" },
      { titulo: "Renovación de préstamos", ruta: "/procesos/renovacion" },
    ],
  },
  {
    clave: "consultas",
    titulo: "Consultas",
    texto: "Buscar clientes, préstamos, cuotas y recibos",
    icono: FiSearch,
    items: [
      { titulo: "Clientes", ruta: "/consultas/clientes" },
      { titulo: "Préstamos", ruta: "/consultas/prestamos" },
      { titulo: "Cuotas de un préstamo", ruta: "/consultas/cuotas" },
      { titulo: "Recibos emitidos", ruta: "/consultas/recibos" },
    ],
  },
  {
    clave: "reportes",
    titulo: "Reportes",
    texto: "Informes imprimibles de cartera, mora e ingresos",
    icono: FiFileText,
    items: [
      {
        titulo: "Estado de cuenta del cliente",
        ruta: "/reportes/estado-cuenta",
      },
      { titulo: "Cartera de préstamos", ruta: "/reportes/cartera" },
      { titulo: "Cuotas vencidas y mora", ruta: "/reportes/mora" },
      { titulo: "Ingresos por fecha", ruta: "/reportes/ingresos" },
    ],
  },
];

export default menu;
