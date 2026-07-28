import type { Metadata } from "next";
import { Toast } from "@heroui/react";
import "./globals.css";

export const metadata: Metadata = {
  title: "Hosp App",
  description: "Sistema de gestión hospitalaria",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" className="h-full antialiased bg-[#f5f5f5]">
      <body className="min-h-full pb-16">
        {children}
        <Toast.Provider placement="top" />
      </body>
    </html>
  );
}
