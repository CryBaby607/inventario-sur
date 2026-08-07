import type { Metadata } from "next";
import "./globals.css";
import { Sidebar } from "@/components/Sidebar";

export const metadata: Metadata = {
  title: "Inventario Sur — Sistema de Gestión",
  description: "Sistema de gestión de inventario para la bodega universitaria del campus sur",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es">
      <head>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      </head>
      <body>
        <Sidebar />
        <main
          className="md:ml-sidebar min-h-screen p-[clamp(1.25rem,3vw,2.5rem)] md:pt-[clamp(1.25rem,3vw,2.5rem)] pt-[calc(clamp(1.25rem,3vw,2.5rem)+60px)] transition-[margin-left] duration-250 ease-out"
        >
          {children}
        </main>
      </body>
    </html>
  );
}
