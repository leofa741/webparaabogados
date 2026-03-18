import type { Metadata } from "next";
import { Playfair_Display, Lato } from 'next/font/google'
import "./globals.css";
import { Analytics } from "@vercel/analytics/next"

// Configura Playfair para los títulos
const playfair = Playfair_Display({ 
  subsets: ['latin'],
  variable: '--font-playfair', // Creamos una variable CSS
})

// Configura Lato para el texto normal
const lato = Lato({ 
  weight: ['300', '400', '700'],
  subsets: ['latin'],
  variable: '--font-lato',
})

export const metadata: Metadata = {
  title: "Web para Abogados",
  description: "Diseñamos sitios web que transmiten autoridad, confianza y excelencia.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es">
      <body
        className={`${playfair.variable} ${lato.variable} antialiased`}
      >
        {children}
        <Analytics />
      </body>
    </html>
  );
}
