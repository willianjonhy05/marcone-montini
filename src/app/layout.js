import { Cinzel, Cormorant_Garamond, Inter } from "next/font/google";
import "./globals.css";
import { JSON_LD_BUSINESS, JSON_LD_FAQ } from "@/data/siteData";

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

export const metadata = {
  title: "Massoterapia em Teresina | Marcone Montini — Horto",
  description:
    "Massagem relaxante, ventosaterapia, liberação miofascial, quiropraxia e Head Spa no Horto, em Teresina-PI. Recuperação muscular, relaxamento e performance com hora marcada e total discrição. Agende pelo WhatsApp (86) 98185-0719.",
  robots: {
    index: true,
    follow: true,
    "max-image-preview": "large",
  },
  authors: [{ name: "Marcone Montini" }],
  other: {
    "geo.region": "BR-PI",
    "geo.placename": "Teresina",
  },
  icons: {
    icon: [
      { url: "/pacote-assets/favicon/favicon.ico", sizes: "any" },
      { url: "/pacote-assets/favicon/favicon-32x32.png", sizes: "32x32", type: "image/png" },
      { url: "/pacote-assets/favicon/favicon-16x16.png", sizes: "16x16", type: "image/png" },
    ],
    apple: "/pacote-assets/favicon/apple-touch-icon.png",
  },
  manifest: "/pacote-assets/favicon/site.webmanifest",
  openGraph: {
    type: "website",
    locale: "pt_BR",
    siteName: "Marcone Montini — Massoterapia",
    title: "Massoterapia em Teresina | Marcone Montini — Horto",
    description:
      "Desacelere. Seu corpo merece. Massagem relaxante, ventosaterapia, quiropraxia e Head Spa no Horto, em Teresina — com hora marcada e total discrição.",
    images: [
      {
        url: "https://github.com/willianjonhy05/marconemontini/blob/main/pacote-assets/imagens/og-image.jpg?raw=true",
        width: 1200,
        height: 630,
        alt: "Marcone Montini — Massoterapia em Teresina. Desacelere. Seu corpo merece.",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Massoterapia em Teresina | Marcone Montini — Horto",
    description:
      "Desacelere. Seu corpo merece. Massoterapia no Horto, em Teresina — com hora marcada e total discrição.",
    images: [
      "https://github.com/willianjonhy05/marconemontini/blob/main/pacote-assets/imagens/og-image.jpg?raw=true",
    ],
  },
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="pt-BR"
      className={`${cinzel.variable} ${cormorant.variable} ${inter.variable}`}
    >
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(JSON_LD_BUSINESS) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(JSON_LD_FAQ) }}
        />
        {children}
      </body>
    </html>
  );
}