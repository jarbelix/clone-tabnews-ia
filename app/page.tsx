import { Suspense } from "react";
import Link from "next/link";
import Confete from "./confete";
import styles from "./page.module.css";

export const dynamic = "force-dynamic";

const TABNEWS_URL = "https://www.tabnews.com.br";

async function obterTotalDeConteudos(): Promise<number | null> {
  try {
    const resposta = await fetch(
      `${TABNEWS_URL}/api/v1/contents?strategy=new&page=1&per_page=1`,
      { cache: "no-store" },
    );

    if (!resposta.ok) {
      return null;
    }

    const total = Number(resposta.headers.get("x-pagination-total-rows"));

    return Number.isFinite(total) ? total : null;
  } catch {
    return null;
  }
}

// Componente assíncrono isolado: apenas ele aguarda a API, sob um
// <Suspense>, para o restante da página ser renderizado de imediato.
async function TotalDeConteudos() {
  const totalDeConteudos = await obterTotalDeConteudos();

  if (totalDeConteudos === null) {
    return (
      <>Não foi possível carregar o total de conteúdos publicados agora.</>
    );
  }

  return (
    <>
      Total de conteúdos publicados no TabNews:{" "}
      <strong>{totalDeConteudos.toLocaleString("pt-BR")}</strong>
    </>
  );
}

export default function Home() {
  return (
    <main className={styles.pagina}>
      <Confete />

      <section className={styles.conteudo}>
        <h1 className={styles.titulo}>Em Construção</h1>

        <p className={styles.frase}>
          Estamos neste exato momento reconstruindo o TabNews, um lugar na
          internet para quem trabalha com tecnologia e precisa consumir
          conteúdos com valor concreto
        </p>

        <p className={styles.total}>
          <Suspense fallback="Carregando o total de conteúdos publicados...">
            <TotalDeConteudos />
          </Suspense>
        </p>

        <a
          className={styles.linkOficial}
          href={TABNEWS_URL}
          target="_blank"
          rel="noopener noreferrer"
        >
          Visite o TabNews oficial
        </a>
      </section>

      <footer className={styles.rodape}>
        <Link href="/nomes">Nomes</Link>
        <span aria-hidden="true">·</span>
        <Link href="/hackeado">Hackeado</Link>
      </footer>
    </main>
  );
}
