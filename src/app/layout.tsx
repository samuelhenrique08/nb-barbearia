import type { Metadata } from "next";
import { Playfair_Display, Montserrat } from "next/font/google";
import "./globals.css";

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
});

const montserrat = Montserrat({
  variable: "--font-montserrat",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "NB Barbearia | Estilo e Tradição",
  description: "Agende seu horário na NB Barbearia. Cortes, barba e cuidados masculinos com excelência.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR">
      <body
        className={`${playfair.variable} ${montserrat.variable} font-sans bg-nb-navy text-nb-cream antialiased`}
      >
        {children}
      </body>
    </html>
  );
}