import { LanguageProvider } from "@/components/Language";
import type { Metadata } from "next";
import { Header } from "@/components/Header";
import "./globals.css";
import "./projects.css";
import "./about.css";
import "./detail.css";
import "./contact.css";

export const metadata: Metadata = {
  title: { default: "Abdoulaye Wade TOURE | Data Engineer", template: "%s | AWT" },
  description: "Data engineering, mathematics and software engineering portfolio.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body suppressHydrationWarning>
        <script dangerouslySetInnerHTML={{__html: "try { if (localStorage.getItem('theme') === 'dark') document.body.classList.add('dark'); } catch {}"}} />
        <LanguageProvider>
          <Header />
          {children}
        </LanguageProvider>
      </body>
    </html>
  );
}
