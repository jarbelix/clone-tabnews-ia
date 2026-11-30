import type { Metadata } from "next";
import Hackeado from "./hackeado";

export const metadata: Metadata = {
  title: "ALERTA DE SEGURANÇA",
};

export default function HackeadoPage() {
  return <Hackeado />;
}
