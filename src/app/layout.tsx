import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import MainNav from "@/components/layout/MainNav";
import { ThemeProvider } from "@/lib/theme";
import { I18nProvider } from "@/lib/i18n";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Cubo Recap — Domina lo aprendido",
  description:
    "Plataforma interactiva de recapitulación de masterclasses. No memorices, interactúa.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" className="dark" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased min-h-screen bg-background transition-colors duration-300`}
      >
        <ThemeProvider>
          <I18nProvider>
            <MainNav />
            <main className="pt-[75px]">{children}</main>
          </I18nProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
