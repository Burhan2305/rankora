import type { Metadata, Viewport } from "next";
import { Newsreader, Schibsted_Grotesk } from "next/font/google";
import { Footer, Header } from "@/components/Chrome";
import "./globals.css";
import { ButtonFx } from "@/components/ButtonFx";
import { SmoothScroll } from "@/components/SmoothScroll";

const display = Schibsted_Grotesk({ subsets: ["latin"], variable: "--font-display-face", display: "swap" });
const serif = Newsreader({ subsets: ["latin"], style: ["italic"], variable: "--font-serif-face", display: "swap" });

/**
 * Runs before first paint. Motion is on for every visitor (the owner's choice, as on the portfolio); ?motion=off turns it off for the session.
 * The theme is the visitor's saved choice, else their system's.
 */
const boot = `(function(){try{var d=document.documentElement,q=new URLSearchParams(location.search).get('motion');if(q==='on'||q==='off')sessionStorage.setItem('rankora-motion',q);if(sessionStorage.getItem('rankora-motion')!=='off')d.classList.add('motion');var t=localStorage.getItem('rankora-theme');if(t?t==='dark':matchMedia('(prefers-color-scheme: dark)').matches)d.classList.add('dark')}catch(e){}})();`;

export const metadata: Metadata = {
  metadataBase: new URL("https://rankora.example"),
  title: { default: "RANKORA: Search visibility that drives growth", template: "%s | RANKORA" },
  description:
    "RANKORA is a fictional SEO and digital growth agency: technical SEO, content, guest posting and editorial link building. A portfolio concept by BURHAN.",
  robots: { index: false },
};

export const viewport: Viewport = { themeColor: "#14243a" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${display.variable} ${serif.variable}`} data-scroll-behavior="smooth" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: boot }} />
      </head>
      <body>
        <SmoothScroll />
        <ButtonFx />
        <a href="#main" className="sr-only z-[100] rounded bg-orange px-4 py-2 font-semibold focus:not-sr-only focus:fixed focus:top-3 focus:left-3">
          Skip to content
        </a>
        <Header />
        <main id="main">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
