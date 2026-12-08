"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import styles from "./hackeado.module.css";

const caracteres = "01ABCDEF#@$%&*!<>/\\{}[]";

// Chuva de caracteres vermelhos no canvas. Não guarda estado React: a
// animação vive no canvas, então este componente nunca re-renderiza.
function MatrixChuva() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let colunas: number[] = [];
    let frame = 0;
    const tamanho = 16;

    const ajustar = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      colunas = Array.from(
        { length: Math.floor(canvas.width / tamanho) },
        () => Math.random() * -100,
      );
      // Redefinir width/height zera o estado do contexto 2D, então a fonte
      // precisa ser reaplicada aqui (e não a cada frame).
      ctx.font = `${tamanho}px monospace`;
    };

    const desenhar = () => {
      // Cacheia dimensões e total de caracteres fora do laço: o loop roda a
      // cada frame, então cada acesso conta.
      const { width: largura, height: altura } = canvas;
      const totalCaracteres = caracteres.length;

      ctx.fillStyle = "rgba(5, 0, 0, 0.08)";
      ctx.fillRect(0, 0, largura, altura);
      ctx.fillStyle = "#ff2b2b";

      for (let i = 0; i < colunas.length; i++) {
        const y = colunas[i];
        const caracter =
          caracteres[Math.floor(Math.random() * totalCaracteres)];
        ctx.fillText(caracter, i * tamanho, y * tamanho);
        colunas[i] = y * tamanho > altura && Math.random() > 0.975 ? 0 : y + 1;
      }

      frame = requestAnimationFrame(desenhar);
    };

    ajustar();
    window.addEventListener("resize", ajustar);
    desenhar();

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("resize", ajustar);
    };
  }, []);

  return <canvas ref={canvasRef} className={styles.matrix} />;
}

// Texto digitando no "terminal". O estado fica isolado aqui para que cada
// caractere digitado re-renderize apenas este bloco, e não a página toda.
function Terminal() {
  const [linhas, setLinhas] = useState<string[]>([]);
  const [linhaAtual, setLinhaAtual] = useState<string | null>(null);

  useEffect(() => {
    const mensagens = [
      "Conectando ao seu dispositivo...",
      `Endereço IP obtido: 192.168.${Math.floor(Math.random() * 255)}.${Math.floor(Math.random() * 255)}`,
      "Localização aproximada: São Paulo, BR",
      `Navegador identificado: ${navigator.userAgent.split(")")[0]})`,
      "Extraindo arquivos pessoais... [OK]",
      "Acesso à câmera e microfone... [OK]",
      "Injetando payload no sistema... [OK]",
      "ATENÇÃO: seus dados foram sequestrados.",
    ];

    let cancelado = false;
    const timeouts = new Set<ReturnType<typeof setTimeout>>();

    function agendar(fn: () => void, ms: number) {
      const timeout = setTimeout(() => {
        timeouts.delete(timeout);
        fn();
      }, ms);
      timeouts.add(timeout);
    }

    function digitar(indice: number, posicao: number) {
      if (cancelado || indice >= mensagens.length) return;

      const texto = mensagens[indice];
      setLinhaAtual(texto.slice(0, posicao));

      if (posicao < texto.length) {
        agendar(() => digitar(indice, posicao + 1), 18);
      } else {
        agendar(() => {
          setLinhas((anteriores) => [...anteriores, texto]);
          setLinhaAtual(null);
          agendar(() => digitar(indice + 1, 0), 300);
        }, 18);
      }
    }

    agendar(() => digitar(0, 0), 500);

    return () => {
      cancelado = true;
      timeouts.forEach(clearTimeout);
    };
  }, []);

  return (
    <div className={styles.terminal}>
      {linhas.map((linha, indice) => (
        <div key={indice} className={styles.linha}>
          {linha}
        </div>
      ))}
      {linhaAtual !== null ? (
        <div className={styles.linha}>
          {linhaAtual}
          <span className={styles.cursor} />
        </div>
      ) : null}
    </div>
  );
}

// Porcentagem da barra. Isolada para não re-renderizar terminal/contador.
function BarraProgresso() {
  const [progresso, setProgresso] = useState(0);

  useEffect(() => {
    let atual = 0;
    const intervalo = setInterval(() => {
      atual = Math.min(100, atual + Math.floor(Math.random() * 4));
      setProgresso(atual);
      if (atual >= 100) clearInterval(intervalo);
    }, 420);

    return () => clearInterval(intervalo);
  }, []);

  return (
    <div className={styles.barraWrap}>
      <div>
        CRIPTOGRAFANDO ARQUIVOS... <span>{progresso}%</span>
      </div>
      <div className={styles.barra}>
        <div className={styles.barraProgresso} />
      </div>
    </div>
  );
}

// Contador regressivo. Isolado para atualizar só o próprio texto a cada
// segundo.
function Contador() {
  const [segundos, setSegundos] = useState(300);

  useEffect(() => {
    const intervalo = setInterval(() => {
      setSegundos((atual) => Math.max(0, atual - 1));
    }, 1000);

    return () => clearInterval(intervalo);
  }, []);

  const minutos = String(Math.floor(segundos / 60)).padStart(2, "0");
  const resto = String(segundos % 60).padStart(2, "0");

  return (
    <div className={styles.contador}>
      RESGATE EM{" "}
      <span>
        {minutos}:{resto}
      </span>
    </div>
  );
}

export default function Hackeado() {
  return (
    <main className={styles.pagina}>
      <MatrixChuva />
      <div className={styles.vignette} />
      <div className={styles.scanlines} />

      <div className={styles.conteudo}>
        <div className={styles.skull}>💀</div>
        <h1 className={styles.titulo}>VOCÊ FOI HACKEADO</h1>
        <div className={styles.subtitulo}>■ SISTEMA COMPROMETIDO ■</div>

        <Terminal />
        <BarraProgresso />
        <Contador />
      </div>

      <Link className={styles.saida} href="/nomes" title="Sair da brincadeira">
        sair
      </Link>
    </main>
  );
}
