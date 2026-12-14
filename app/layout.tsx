import type { Metadata } from "next";
import { Cascadia_Mono } from "next/font/google";
import "./globals.css";

const cascadiaMono = Cascadia_Mono({
  variable: "--font-cascadia-mono",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  fallback: ["Consolas", "Courier New", "monospace"],
});

export const metadata: Metadata = {
  title: "Axel Randall Ordoñez Ricaldi | Ingeniería de Software",
  description:
    "Portafolio interactivo tipo consola de Axel Randall Ordoñez Ricaldi, estudiante de Ingeniería de Software (UPC) especializado en ASP.NET, DDD, Flutter y desarrollo Full Stack.",
  keywords: [
    "Axel Ordoñez",
    "Ingeniería de Software",
    "Software Engineer",
    "Full Stack",
    "Flutter",
    "Kotlin",
    "ASP.NET",
    "Domain-Driven Design",
    "UPC",
  ],
  authors: [{ name: "Axel Randall Ordoñez Ricaldi" }],
  openGraph: {
    title: "Axel Randall Ordoñez Ricaldi | Ingeniería de Software",
    description:
      "Portafolio interactivo tipo consola: arquitectura DDD, desarrollo Full Stack y aplicaciones móviles.",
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
    <html lang="es" className={cascadiaMono.variable}>
      <body className="min-h-[100dvh] bg-[#0c0c0c] text-[#e5e5e5] font-mono antialiased selection:bg-[#e5e5e5] selection:text-[#0c0c0c]">
        {children}
      </body>
    </html>
  );
}
