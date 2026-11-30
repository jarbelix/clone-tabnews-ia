import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Clone TabNews IA",
  description: "Páginas de exemplo migradas para o Next.js",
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
