import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800", "900"],
});

export const metadata: Metadata = {
  title: "Corporación Moijas | Gestión Integral de Residuos Sólidos",
  description:
    "Soluciones integrales en el manejo de residuos sólidos. Comercialización de residuos peligrosos y no peligrosos, transporte, destrucción de residuos y saneamiento ambiental.",
  keywords: [
    "residuos sólidos",
    "reciclaje",
    "gestión ambiental",
    "residuos peligrosos",
    "saneamiento ambiental",
    "transporte de residuos",
  ],
  authors: [{ name: "Corporación Moijas" }],
  openGraph: {
    title: "Corporación Moijas | Gestión Integral de Residuos Sólidos",
    description:
      "Soluciones integrales en el manejo de residuos sólidos. Su aliado ambiental.",
    type: "website",
    locale: "es_PE",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" suppressHydrationWarning>
      <body className={`${inter.variable} antialiased`}>{children}</body>
    </html>
  );
}
