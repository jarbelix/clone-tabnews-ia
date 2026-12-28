import { Pool, type PoolConfig, type QueryResultRow } from "pg";

// Nos ambientes hospedados a DATABASE_URL tem prioridade; as credenciais
// separadas atendem o banco local, que não usa SSL.
function obterCredenciais(): PoolConfig {
  if (process.env.DATABASE_URL) {
    return {
      connectionString: process.env.DATABASE_URL,
      // Verifica o certificado do servidor. Um `sslmode` na própria URL
      // prevalece sobre este valor.
      ssl: true,
    };
  }

  return {
    host: process.env.POSTGRES_HOST,
    port: Number(process.env.POSTGRES_PORT),
    user: process.env.POSTGRES_USER,
    password: process.env.POSTGRES_PASSWORD,
    database: process.env.POSTGRES_DB,
  };
}

const pool = new Pool({
  ...obterCredenciais(),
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
