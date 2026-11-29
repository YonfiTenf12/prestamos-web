import bcrypt from "bcryptjs";
import { getPool, sql } from "./db.js";

const clave = process.argv[2];
if (!clave) {
  console.log("Uso: node crear-admin.js TuClave");
  process.exit(1);
}

const hash = await bcrypt.hash(clave, 10);
const pool = await getPool();
await pool
  .request()
  .input("hash", sql.VarChar, hash)
  .query(
    "UPDATE usuarios SET clave_hash = @hash WHERE nombre_usuario = 'admin'",
  );

console.log("Clave del admin actualizada");
process.exit(0);
