import Link from "next/link";
import styles from "./page.module.css";

export default function Home() {
  return (
    <main className={styles.pagina}>
      <h1>Páginas</h1>
      <ul className={styles.lista}>
        <li>
          <Link href="/nomes">Lista de Nomes</Link>
        </li>
        <li>
          <Link href="/hackeado">Hackeado</Link>
        </li>
      </ul>
    </main>
  );
}
