import sql, { ConnectionPool } from "mssql";

// SQL Server configuration
const config: sql.config = {
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
  server: process.env.DB_HOST || "localhost",
  port: Number(process.env.DB_PORT) || 1433,
  options: {
    encrypt: false,
    trustServerCertificate: true,
  },
};

let pool: ConnectionPool;

export async function initDB() {
  try {
    if (!pool) {
      pool = await sql.connect(config);
      console.log("Connected to SQL Server");
    }
    return pool;
  } catch (error) {
    console.error("SQL Server connection error:", error);
    throw error;
  }
}

export async function queryDB<T = any>(query: string, params?: { [key: string]: any }) {
  try {
    const pool = await initDB();
    const request = pool.request();

    if (params) {
      for (const key in params) {
        request.input(key, params[key]);
      }
    }

    const result = await request.query<T>(query);
    return result.recordset;
  } catch (error) {
    console.error("SQL Server query error:", error);
    throw error;
  }
}
