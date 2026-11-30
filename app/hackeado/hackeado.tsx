"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import styles from "./hackeado.module.css";

const caracteres = "01ABCDEF#@$%&*!<>/\\{}[]";

export default function Hackeado() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [linhas, setLinhas] = useState<string[]>([]);
  const [linhaAtual, setLinhaAtual] = useState<string | null>(null);
  const [progresso, setProgresso] = useState(0);
  const [segundos, setSegundos] = useState(300);

  // Chuva de caracteres vermelhos no canvas.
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
      colunas = Array.from({ length: Math.floor(canvas.width / tamanho) }, () => Math.random() * -100);
    };

    const desenhar = () => {
      ctx.fillStyle = "rgba(5, 0, 0, 0.08)";
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      ctx.font = `${tamanho}px monospace`;
      ctx.fillStyle = "#ff2b2b";

      colunas.forEach((y, i) => {
        const caracter = caracteres[Math.floor(Math.random() * caracteres.length)];
        ctx.fillText(caracter, i * tamanho, y * tamanho);
        colunas[i] = y * tamanho > canvas.height && Math.random() > 0.975 ? 0 : y + 1;
      });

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

  // Texto digitando no "terminal".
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

  // Porcentagem da barra.
  useEffect(() => {
    let atual = 0;
    const intervalo = setInterval(() => {
      atual = Math.min(100, atual + Math.floor(Math.random() * 4));
      setProgresso(atual);
      if (atual >= 100) clearInterval(intervalo);
    }, 420);
    return () => clearInterval(intervalo);
  }, []);

  // Contador regressivo.
  useEffect(() => {
    const intervalo = setInterval(() => {
      setSegundos((atual) => Math.max(0, atual - 1));
    }, 1000);
    return () => clearInterval(intervalo);
  }, []);

  const minutos = String(Math.floor(segundos / 60)).padStart(2, "0");
  const resto = String(segundos % 60).padStart(2, "0");

  return (
    <main className={styles.pagina}>
      <canvas ref={canvasRef} className={styles.matrix} />
      <div className={styles.vignette} />
      <div className={styles.scanlines} />

      <div className={styles.conteudo}>
        <div className={styles.skull}>💀</div>
        <h1 className={styles.titulo}>VOCÊ FOI HACKEADO</h1>
        <div className={styles.subtitulo}>■ SISTEMA COMPROMETIDO ■</div>

        <div className={styles.terminal}>
          {linhas.map((linha, indice) => (
            <div key={indice} className={styles.linha}>
              {linha}
            </div>
          ))}
          {linhaAtual !== null && (
            <div className={styles.linha}>
              {linhaAtual}
              <span className={styles.cursor} />
            </div>
          )}
        </div>

        <div className={styles.barraWrap}>
          <div>
            CRIPTOGRAFANDO ARQUIVOS... <span>{progresso}%</span>
          </div>
          <div className={styles.barra}>
            <div className={styles.barraProgresso} />
          </div>
        </div>

        <div className={styles.contador}>
          RESGATE EM <span>{minutos}:{resto}</span>
        </div>
      </div>

      <Link className={styles.saida} href="/nomes" title="Sair da brincadeira">
        sair
      </Link>
    </main>
  );
}
