// En premier : les styles des composants doivent passer après les styles globaux.
import "./globals.css";
import { Vend_Sans } from "next/font/google";
import Site from "@/components/Site";

const courant = Vend_Sans({ subsets: ["latin"], variable: "--courant", adjustFontFallback: false });

export const metadata = {
  title: {
    default: "Pamplemousse | Studio de branding food et boissons",
    template: "%s | Pamplemousse",
  },
  description: "Studio de branding food et boissons. Projet concept, marque fictive.",
};

export const viewport = { themeColor: "#fff4e3" };

export default function RootLayout({ children }) {
  return (
    <html lang="fr" className={courant.variable}>
      <head>
        <link
          rel="preload"
          href="/fonts/strata/strata.woff2"
          as="font"
          type="font/woff2"
          crossOrigin="anonymous"
        />
        <noscript>
          <style>{`[data-apparait] { visibility: visible !important } [data-rideau] { display: none }`}</style>
        </noscript>
      </head>
      <body>
        <Site>{children}</Site>
      </body>
    </html>
  );
}
