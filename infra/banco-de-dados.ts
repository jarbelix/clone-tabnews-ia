import { Pool, type QueryResultRow } from "pg";

const pool = new Pool({
  host: process.env.POSTGRES_HOST,
  port: Number(process.env.POSTGRES_PORT),
  user: process.env.POSTGRES_USER,
  password: process.env.POSTGRES_PASSWORD,
  database: process.env.POSTGRES_DB,
  connectionTimeoutMillis: 5_000,
});

// Sem este ouvinte, a queda de uma conexão ociosa (por exemplo, ao reiniciar o
// banco) derrubaria o servidor inteiro.
pool.on("error", (erro) => {
  console.error("Conexão ociosa com o banco de dados perdida:", erro);
});

export async function consultar<Linha extends QueryResultRow>(
  sql: string,
  valores?: unknown[],
): Promise<Linha[]> {
  const resultado = await pool.query<Linha>(sql, valores);
  return resultado.rows;
}
