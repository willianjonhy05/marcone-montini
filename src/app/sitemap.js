import { SITE_URL } from "@/data/siteData";

// Página única indexável. Sem lastModified dinâmico: new Date() a cada
// build/revalidação ensinaria o buscador a ignorar o campo.
export default function sitemap() {
  return [
    {
      url: `${SITE_URL}/`,
      changeFrequency: "monthly",
      priority: 1.0,
    },
  ];
}
