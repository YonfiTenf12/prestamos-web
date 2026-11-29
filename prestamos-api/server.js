import express from "express";
import cors from "cors";
import bcrypt from "bcryptjs";
import "dotenv/config";
import { getPool, sql } from "./db.js";

const app = express();
app.use(cors({ origin: "http://localhost:5173" }));
app.use(express.json());

app.post("/api/login", async (req, res) => {
  const { usuario, clave } = req.body;

  if (!usuario || !clave) {
    return res.status(400).json({ mensaje: "Escribe tu usuario y tu clave" });
  }

  try {
    const pool = await getPool();
    const r = await pool.request().input("usuario", sql.VarChar, usuario)
      .query(`SELECT id, nombre_usuario, nombre_completo, clave_hash, estado
              FROM usuarios WHERE nombre_usuario = @usuario`);

    const u = r.recordset[0];
    const valido =
      u && u.estado === "Activo" && (await bcrypt.compare(clave, u.clave_hash));

    if (!valido) {
      return res.status(401).json({ mensaje: "Usuario o clave incorrectos" });
    }

    res.json({
      id: u.id,
      usuario: u.nombre_usuario,
      nombre: u.nombre_completo,
    });
  } catch (err) {
    console.error("Error en login:", err.message);
    res.status(500).json({ mensaje: "Error del servidor" });
  }
});

const puerto = process.env.PORT || 3001;
app.listen(puerto, () =>
  console.log(`Servidor listo en http://localhost:${puerto}`),
);
