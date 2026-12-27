// Fonte da verdade: API do sistema de agendamentos.
// Server Components + ISR: preço/serviço novo aparece sem redeploy.
export const API_BASE_URL = (
  process.env.NEXT_PUBLIC_API_BASE_URL ||
  "https://agendamentos.marconemontini.com.br"
).replace(/\/$/, "");

export const AGENDAMENTO_URL = `${API_BASE_URL}/`;
const REVALIDATE = 300; // 5 minutos

async function buscar(caminho) {
  try {
    const res = await fetch(`${API_BASE_URL}${caminho}`, {
      next: { revalidate: REVALIDATE },
      headers: { Accept: "application/json" },
    });
    if (!res.ok) return null;
    return await res.json();
  } catch {
    return null; // fallback gracioso: a página nunca quebra se a API cair
  }
}

export async function getProfissional() {
  const dados = await buscar("/api/profissional/");
  return dados && typeof dados === "object" ? dados : null;
}

export async function getServicos() {
  const dados = await buscar("/api/servicos/");
  return Array.isArray(dados) ? dados : [];
}

export function agruparPorCategoria(servicos) {
  const mapa = new Map();
  for (const servico of servicos) {
    const categoria = servico.categoria || { nome: "Serviços", slug: "servicos", ordem_exibicao: 99 };
    if (!mapa.has(categoria.slug)) mapa.set(categoria.slug, { categoria, servicos: [] });
    mapa.get(categoria.slug).servicos.push(servico);
  }
  return [...mapa.values()].sort(
    (a, b) => (a.categoria.ordem_exibicao ?? 99) - (b.categoria.ordem_exibicao ?? 99)
  );
}

export function formatarPreco(preco) {
  const valor = Number(preco);
  if (!Number.isFinite(valor)) return "";
  return valor.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
}

export function formatarDuracao(minutos) {
  const m = Number(minutos);
  if (!Number.isFinite(m) || m <= 0) return "";
  if (m < 60) return `${m} min`;
  const h = Math.floor(m / 60);
  const resto = m % 60;
  return resto ? `${h}h${String(resto).padStart(2, "0")}` : `${h}h`;
}
