import type { Metadata } from "next";
import { Inter } from "next/font/google";
import Analytics from "@/components/Analytics";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Sofá sob medida em Goiânia | Performance Estofados",
  description:
    "Fábrica de sofás sob medida em Goiânia. Escolha tamanho, tecido e cor direto com o fabricante — sem intermediário. Faça seu orçamento pelo WhatsApp.",
  openGraph: {
    title: "Sofá sob medida em Goiânia | Performance Estofados",
    description:
      "Sofá feito sob medida, direto de fábrica. Fabricante, não revendedor. Faça seu orçamento pelo WhatsApp.",
    locale: "pt_BR",
    type: "website",
    siteName: "Performance Estofados",
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "FurnitureStore",
  name: "Performance Estofados",
  description:
    "Fábrica de sofás sob medida em Goiânia/GO. Fabricação própria, tecidos e medidas personalizadas.",
  address: {
    "@type": "PostalAddress",
    addressLocality: "Goiânia",
    addressRegion: "GO",
    addressCountry: "BR",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR" className={`${inter.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col font-sans">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        {children}
        <Analytics />
      </body>
    </html>
  );
}
