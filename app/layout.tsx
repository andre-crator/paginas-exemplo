import type { Metadata, Viewport } from "next";
import { Inter, Fraunces, Cormorant_Garamond, Nunito } from "next/font/google";
import "./globals.css";

// Cada exemplo usa um par de fontes diferente; todas ficam disponíveis como variáveis CSS.
const inter = Inter({ subsets: ["latin"], variable: "--f-inter" });
const fraunces = Fraunces({ subsets: ["latin"], variable: "--f-fraunces" });
const cormorant = Cormorant_Garamond({ subsets: ["latin"], weight: ["400", "500", "600", "700"], variable: "--f-cormorant" });
const nunito = Nunito({ subsets: ["latin"], variable: "--f-nunito" });

export const metadata: Metadata = {
  title: "Páginas de exemplo · André Borges",
  description: "Exemplos de páginas para negócios locais, feitos para o portfólio de freelas de André Borges.",
  robots: { index: false, follow: false },
};

export const viewport: Viewport = { width: "device-width", initialScale: 1 };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR" className={`${inter.variable} ${fraunces.variable} ${cormorant.variable} ${nunito.variable}`}>
      <body>{children}</body>
    </html>
  );
}
