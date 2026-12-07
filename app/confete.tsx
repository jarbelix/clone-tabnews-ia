"use client";

import { useEffect, useState } from "react";
import ReactConfetti from "react-confetti";

const DURACAO_MS = 6000;

export default function Confete() {
  const [dimensoes, setDimensoes] = useState({ width: 0, height: 0 });
  const [ativo, setAtivo] = useState(true);

  useEffect(() => {
    function atualizarDimensoes() {
      // Devolve o mesmo objeto quando nada mudou para o React descartar
      // re-renders disparados por `resize` sem alteração real de tamanho.
      setDimensoes((anteriores) =>
        anteriores.width === window.innerWidth &&
        anteriores.height === window.innerHeight
          ? anteriores
          : { width: window.innerWidth, height: window.innerHeight },
      );
    }

    atualizarDimensoes();
    window.addEventListener("resize", atualizarDimensoes);

    const timer = setTimeout(() => setAtivo(false), DURACAO_MS);

    return () => {
      window.removeEventListener("resize", atualizarDimensoes);
      clearTimeout(timer);
    };
  }, []);

  if (!ativo || dimensoes.width === 0) {
    return null;
  }

  return (
    <ReactConfetti
      width={dimensoes.width}
      height={dimensoes.height}
      numberOfPieces={300}
      recycle={false}
      style={{ position: "fixed", inset: 0, pointerEvents: "none", zIndex: 1 }}
    />
  );
}
