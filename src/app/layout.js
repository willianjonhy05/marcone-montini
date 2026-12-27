import { Cinzel, Cormorant_Garamond, Inter } from "next/font/google";
import "./globals.css";
import { JSON_LD_FAQ, PROFISSIONAL_FALLBACK, SITE_URL } from "@/data/siteData";
import { getProfissional } from "@/lib/api";

const cinzel = Cinzel({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-cinzel",
});

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["500"],
  style: ["italic"],
  variable: "--font-cormorant",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-inter",
});

export const viewport = {
  themeColor: "#262425",
};

export async function generateMetadata() {
  const profissional = { ...PROFISSIONAL_FALLBACK, ...((await getProfissional()) || {}) };
  const titulo = "Massoterapia em Teresina | Marcone Montini — Horto";
  const descricao =
    "Massagem relaxante, ventosaterapia, liberação miofascial, quiropraxia e Head Spa no Horto, em Teresina-PI. Agende online, com hora marcada e total discrição.";
  return {
    metadataBase: new URL(SITE_URL),
    title: titulo,
    description: descricao,
    alternates: { canonical: "/" },
    robots: { index: true, follow: true, "max-image-preview": "large" },
    authors: [{ name: profissional.nome_profissional }],
    other: { "geo.region": "BR-PI", "geo.placename": "Teresina" },
    icons: {
      icon: [
        { url: "/pacotes-assets/favicon/favicon.ico", sizes: "any" },
        { url: "/pacotes-assets/favicon/favicon-32x32.png", sizes: "32x32", type: "image/png" },
        { url: "/pacotes-assets/favicon/favicon-16x16.png", sizes: "16x16", type: "image/png" },
      ],
      apple: "/pacotes-assets/favicon/apple-touch-icon.png",
    },
    manifest: "/pacotes-assets/favicon/site.webmanifest",
    openGraph: {
      type: "website",
      locale: "pt_BR",
      url: SITE_URL,
      siteName: "Marcone Montini — Massoterapia",
      title: titulo,
      description: "Desacelere. Seu corpo merece. Massoterapia no Horto, em Teresina — agende online.",
      images: [{ url: profissional.foto_url, alt: `${profissional.nome_profissional} — Massoterapia em Teresina` }],
    },
    twitter: {
      card: "summary_large_image",
      title: titulo,
      description: "Desacelere. Seu corpo merece. Massoterapia no Horto, em Teresina — agende online.",
      images: [profissional.foto_url],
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