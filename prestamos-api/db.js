import sql from "mssql";
import "dotenv/config";

const config = {
  server: process.env.DB_SERVER,
  database: process.env.DB_NAME,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  port: Number(process.env.DB_PORT) || 1433,
  options: { encrypt: false, trustServerCertificate: true },
};

let pool;

export async function getPool() {
  if (!pool) pool = await sql.connect(config);
  return pool;
}

export { sql };
