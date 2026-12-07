import type { Metadata } from "next";
import "./globals.css";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";

export const metadata: Metadata = {
  metadataBase: new URL("https://benkhemistesnim.netlify.app"),
  title: "Tesnim Ben Khemis | Data Analytics & Business Intelligence",
  description: "Étudiante en master Business Analytics, spécialisée dans l'analyse de données, Power BI et la Business Intelligence. Disponible pour un stage PFE dès février 2027.",
  alternates: { canonical: "/" },
  openGraph: { title: "Tesnim Ben Khemis | Data Analytics & Business Intelligence", description: "Portfolio de Tesnim Ben Khemis", type: "website" },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="fr"><body><a href="#contenu" className="focus-ring sr-only focus:not-sr-only fixed left-4 top-4 z-50 rounded bg-white px-4 py-3 shadow">Aller au contenu</a><Header />{children}<Footer /></body></html>;
}
