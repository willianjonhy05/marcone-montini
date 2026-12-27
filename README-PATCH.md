# Landing Next.js consumindo a API — como aplicar

Adaptação da landing do Marcone Montini (repo `willianjonhy05/marcone-montini`,
que já estava convertido para Next.js) para buscar as informações dinâmicas na
API do sistema de agendamentos.

## O que mudou

- **`src/lib/api.js` (novo)** — cliente da API no servidor:
  `GET /api/profissional/` e `GET /api/servicos/` com ISR
  (`revalidate: 300`, ou seja, preço/serviço novo aparece em até 5 minutos,
  sem redeploy). Se a API cair, retorna vazio e a página usa o conteúdo
  institucional de reserva — nunca quebra.
- **Dados dinâmicos na página** — nome, foto e biografia do profissional
  (seção Sobre), Instagram, WhatsApp de contato, endereço e Google Maps
  (Localização e rodapé) e os serviços agrupados por categoria na
  `ordem_exibicao` da API, com preço em R$ brasileiro, duração, descrição e
  imagem. Serviço sem imagem (`imagem_url: null`) mostra cartão elegante com
  o monograma, nunca imagem quebrada.
- **Botão de agendamento** — “Agendar horário” no menu (CTA primário), no
  hero, em cada cartão de serviço, na localização e na chamada final, todos
  para `https://agendamentos.marconemontini.com.br/`.
- **WhatsApp de agendar removido** — inclusive o botão flutuante
  (`FloatingWhatsApp.jsx` foi neutralizado e saiu da página; pode apagar o
  arquivo). O WhatsApp continua só como contato na Localização e no rodapé.
- **SEO com domínio definitivo** — canonical `https://marconemontini.com.br`,
  Open Graph/Twitter com a foto vinda da API, dados estruturados
  `HealthAndBeautyBusiness` montados com endereço/Instagram/telefone/serviços
  da API e ação de reserva apontando para o agendamento. Sitemap e robots já
  existiam e foram mantidos.
- **Correção de caminho de assets** — o código apontava para
  `/pacote-assets/...`, mas a pasta no repo é `public/pacotes-assets/`;
  logo, vídeo do hero, favicons e imagens locais estavam quebrados. Corrigido.
- `next.config.mjs` — `images.remotePatterns` liberando
  `agendamentos.marconemontini.com.br/media/**` para o `next/image`.
- `.env.example` novo (com exceção no `.gitignore` para ele entrar no git).

## Como aplicar

1. Extraia o zip na raiz do repositório, sobrescrevendo os arquivos.
2. (Opcional) Apague `src/components/FloatingWhatsApp.jsx`.
3. Rode local: `npm install` e `npm run dev` — abre em http://localhost:3000
   já com os dados reais da API.
4. Confira, commite e suba. Nada foi commitado por este pacote.

## Variável de ambiente (Vercel)

`NEXT_PUBLIC_API_BASE_URL` — base da API, sem barra no final.
O padrão no código já é `https://agendamentos.marconemontini.com.br`, então a
variável é opcional; defina em Settings → Environment Variables só se um dia a
API mudar de endereço. O botão de agendamento usa a mesma base.

## Publicar na Vercel

1. Importe o repositório na Vercel (framework Next.js detectado sozinho).
2. Settings → Domains: adicione `marconemontini.com.br` e
   `www.marconemontini.com.br` e copie os registros DNS que a Vercel mostrar
   para o Registro.br (valores são específicos do projeto).
3. O subdomínio de agendamentos continua apontando para a VPS — não mexer.
4. Deploy. A página é gerada estática com revalidação de 5 minutos (ISR).

## Testes feitos

- `npm install` + `npm run build` passando; rota `/` estática com
  revalidação de 5m.
- HTML renderizado conferido com dados reais da API: 16 serviços nas
  4 categorias (incl. Terapias quentes, como a API entrega), preços
  formatados, biografia, endereço, Instagram, CTAs “Agendar horário” e
  nenhum “Agendar pelo WhatsApp”/flutuante.
- Extração do zip testada num clone limpo + build novamente.

## Ajuste 26/12/2026 — tamanhos dos cards conforme a versão do Willian

Referência: https://willianjonhy05.github.io/marconemontini/ (style.css ao vivo).
Este zip (`landing-nextjs-api-cards.zip`) substitui o `landing-nextjs-api.zip`.

| Medida | Referência (GitHub Pages) | Next antes | Next agora |
|---|---|---|---|
| Container | `min(1140px, 100% - clamp(2rem, 6vw, 3rem))` | `100% - 3rem` fixo | igual à referência |
| Grade | 1 col.; 2 a partir de 720px; 3 a partir de 1024px; gap 1.4rem | igual | igual |
| Imagem do card | 100% × `aspect-ratio 4/3`, `object-fit: cover`, `height: auto` | sem `height: auto` | igual à referência |
| Padding do corpo | `clamp(1.25rem,4vw,1.5rem) clamp(1.15rem,4.5vw,1.6rem) clamp(1.35rem,4.5vw,1.7rem)` | fixo 1.5/1.6/1.7rem | igual à referência |
| Título / selo | 1.32rem / 0.92rem, padding 0.42×1.05rem | igual | igual |
| Link Agendar | inline-flex, min-height 44px | sem altura mínima | igual à referência |
| Sem imagem (API null) | — | monograma herdava 100%×4/3 | área 4/3 igual à foto, monograma 72×72px |

Larguras resultantes do card (imagem 4/3): 390px de tela → card 358px, imagem 358×268px;
720px → 327×245px; 1024px → 310×233px; desktop ≥1188px → 365×274px.
Observação: as descrições da API são mais longas que os textos curtos da versão estática,
então a altura total do card pode crescer algumas linhas — largura, imagem, padding e
tipografia são os da referência.
