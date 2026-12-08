import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Vokabeltrainer Englisch & Französisch",
  description: "Mobiler Karteikarten-Trainer für Englisch und Französisch.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="de">
      <body className="antialiased">{children}</body>
    </html>
  );
}
