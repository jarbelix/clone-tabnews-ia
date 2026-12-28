import { consultar } from "@/infra/banco-de-dados";

type StatusDoBanco = {
  versao: string;
  maximo_de_conexoes: number;
  conexoes_abertas: number;
};

// O `server_version` pode trazer o pacote da distribuição depois do número,
// como em "19.0 (Debian 19.0-2)"; só o número interessa.
const CONSULTA_DE_STATUS = `
  SELECT
    split_part(current_setting('server_version'), ' ', 1) AS versao,
    current_setting('max_connections')::int AS maximo_de_conexoes,
    (
      SELECT count(*)::int
      FROM pg_stat_activity
      WHERE datname = current_database()
    ) AS conexoes_abertas
`;

export async function GET() {
  try {
    const [bancoDeDados] = await consultar<StatusDoBanco>(CONSULTA_DE_STATUS);

    return Response.json({
      atualizado_em: new Date().toISOString(),
      dependencias: { banco_de_dados: bancoDeDados },
    });
  } catch (erro) {
    console.error("Falha ao consultar o status do banco de dados:", erro);

    return Response.json(
      { erro: "Não foi possível consultar o banco de dados." },
      { status: 503 },
    );
  }
}
