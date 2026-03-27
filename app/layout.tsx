import type { Metadata } from "next";
import { Playfair_Display, Lato } from 'next/font/google'
import "./globals.css";
import { Analytics } from "@vercel/analytics/next"
import Script from "next/script";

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
  title: "Web para Abogados | Diseño de páginas para estudios jurídicos",
  description:
    "Creamos páginas web profesionales para estudios jurídicos. Diseño moderno, optimización para Google y contacto directo por WhatsApp.",

  keywords: [
    "web para abogados",
    "pagina web estudio juridico",
    "diseño web abogados",
    "web estudio jurídico argentina",
    "pagina web para estudio juridico",
  ],

  authors: [{ name: "Web para Abogados" }],

  openGraph: {
    title: "Web para Abogados",
    description:
      "Creamos páginas web profesionales para estudios jurídicos en 48 horas.",
    type: "website",
    locale: "es_AR",
    url: "https://webparaabogados.com.ar",
    siteName: "Web para Abogados",
  },

  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es">
      <head>
        <Script
          src="https://www.googletagmanager.com/gtag/js?id=G-BN6R2GDMJL"
          strategy="afterInteractive"
        />
        <Script id="google-analytics" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'G-BN6R2GDMJL');
          `}
        </Script>
        
<Script src="https://www.googletagmanager.com/gtag/js?id=AW-17893506096" strategy="afterInteractive" />
        <Script id="google-ads" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'AW-17893506096');
          `}
        </Script>
      </head>
      <body
        className={`${playfair.variable} ${lato.variable} antialiased`}
      >
        {children}
        <Analytics />
      </body>
    </html>
  );
}
