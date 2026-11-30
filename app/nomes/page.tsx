import type { Metadata } from "next";
import styles from "./nomes.module.css";

export const metadata: Metadata = {
  title: "Lista de Nomes",
};

const nomes = [
  { nome: "Jarbas", idade: "42 anos" },
  { nome: "Francielia", idade: "38 anos" },
  { nome: "Josué", idade: "29 anos" },
  { nome: "Júlia", idade: "24 anos" },
  { nome: "Baby", idade: "1 ano" },
];

export default function Nomes() {
  return (
    <main className={styles.pagina}>
      <ul className={styles.lista}>
        {nomes.map(({ nome, idade }) => (
          <li key={nome}>
            {nome} <span className={styles.idade}>- {idade}</span>
          </li>
        ))}
      </ul>
    </main>
  );
}
