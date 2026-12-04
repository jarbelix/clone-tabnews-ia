import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Clone TabNews IA",
  description: "Reconstrução do TabNews como exercício do curso.dev",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR">
      <body>{children}</body>
    </html>
  );
}
