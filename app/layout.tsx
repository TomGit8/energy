import type { Metadata } from "next";
import type { ReactNode } from "react";
import "./globals.css";

export const metadata: Metadata = {
  title: "Energy • Data viz ODRE",
  description: "Tableau de bord Next.js connecté à l’API ODRE/data.gouv pour monitorer l’énergie française en temps réel."
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="fr">
      <body>
        <div className="page-shell">
          <header className="site-header">
            <div className="site-header__brand">
              <span className="logo-dot" />
              <div>
                <p className="brand-name">Energy</p>
                <p className="brand-tagline">Data viz énergie</p>
              </div>
            </div>
            <nav className="site-nav">
              <a href="#temps-reel">Temps réel</a>
              <a href="#mix">Mix</a>
              <a href="#ressources">Ressources</a>
            </nav>
            <a className="button bg-slate-900 text-white" href="https://odre.opendatasoft.com/explore/dataset/eco2mix-national-tr/">
              API data.gouv
            </a>
          </header>
          <main>{children}</main>
          <footer className="site-footer">
            <p>© {new Date().getFullYear()} Energy. Données : ODRE / RTE.</p>
            <p className="site-footer__links">
              <a href="/mentions">Mentions légales</a>
              <span aria-hidden>•</span>
              <a href="/privacy">Politique de confidentialité</a>
            </p>
          </footer>
        </div>
      </body>
    </html>
  );
}
