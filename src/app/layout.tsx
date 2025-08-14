import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import "./mata-atlantica.css";
import { Header } from "@/components/layout";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Baitaca Connect - Explore o Parque Nacional",
  description: "Conecte-se com a natureza através das trilhas do Parque Nacional da Serra da Bocaina",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR" style={{margin: 0, padding: 0, width: '100%'}}>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
        style={{
          backgroundColor: '#FEFAE0',
          color: '#2B2B2B',
          margin: 0,
          padding: 0,
          width: '100%',
          minHeight: '100vh'
        }}
      >
        <Header />
        <main 
          style={{
            paddingTop: '64px',
            backgroundColor: '#FEFAE0',
            minHeight: '100vh',
            width: '100%',
            margin: 0,
            padding: '64px 0 0 0'
          }}
        >
          {children}
        </main>
      </body>
    </html>
  );
}
