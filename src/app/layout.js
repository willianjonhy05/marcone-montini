import { Cinzel, Cormorant_Garamond, Inter } from "next/font/google";
import "./globals.css";
import { JSON_LD_FAQ, PROFISSIONAL_FALLBACK, SITE_URL } from "@/data/siteData";
import { getProfissional } from "@/lib/api";

const cinzel = Cinzel({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-cinzel",
  display: "swap",
});

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["500"],
  style: ["italic"],
  variable: "--font-cormorant",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-inter",
  display: "swap",
});

export const viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#262425",
  colorScheme: "dark",
};

export async function generateMetadata() {
  const profissional = { ...PROFISSIONAL_FALLBACK, ...((await getProfissional()) || {}) };
  const titulo = "Massoterapia em Teresina | Marcone Montini — Horto";
  const descricao =
    "Massagem relaxante, ventosaterapia, liberação miofascial, quiropraxia e Head Spa no Horto, em Teresina-PI. Agende online, com hora marcada e total discrição.";
  const descricaoSocial =
    "Desacelere. Seu corpo merece. Massoterapia no Horto, em Teresina — agende online.";
  return {
    metadataBase: new URL(SITE_URL),
    title: titulo,
    description: descricao,
    applicationName: "Marcone Montini — Massoterapia",
    alternates: { canonical: "/" },
    robots: {
      index: true,
      follow: true,
      googleBot: { index: true, follow: true, "max-image-preview": "large" },
    },
    authors: [{ name: profissional.nome_profissional }],
    creator: profissional.nome_profissional,
    other: { "geo.region": "BR-PI", "geo.placename": "Teresina" },
    // Ícones principais vêm das convenções de arquivo do Next
    // (src/app/favicon.ico, icon.png e apple-icon.png, todos com o
    // monograma oficial). Aqui ficam só os tamanhos clássicos.
    icons: {
      icon: [
        { url: "/pacotes-assets/favicon/favicon-32x32.png", sizes: "32x32", type: "image/png" },
        { url: "/pacotes-assets/favicon/favicon-16x16.png", sizes: "16x16", type: "image/png" },
      ],
    },
    manifest: "/pacotes-assets/favicon/site.webmanifest",
    openGraph: {
      type: "website",
      locale: "pt_BR",
      url: "/",
      siteName: "Marcone Montini — Massoterapia",
      title: titulo,
      description: descricaoSocial,
      images: [
        {
          url: "/pacotes-assets/imagens/og-image.jpg",
          width: 1200,
          height: 630,
          type: "image/jpeg",
          alt: "Marcone Montini — Massoterapia em Teresina. Desacelere. Seu corpo merece.",
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: titulo,
      description: descricaoSocial,
      images: [
        {
          url: "/pacotes-assets/imagens/og-image.jpg",
          alt: "Marcone Montini — Massoterapia em Teresina. Desacelere. Seu corpo merece.",
        },
      ],
    },
  };
}

export default function RootLayout({ children }) {
  return (
    <html
      lang="pt-BR"
      className={`${cinzel.variable} ${cormorant.variable} ${inter.variable}`}
    >
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(JSON_LD_FAQ) }}
        />
        {children}
      </body>
    </html>
  );
}
