# Marcone Montini — Landing Page

Landing page de massoterapia em Teresina (PI), com agendamento online.

- **Site no ar:** https://marconemontini.com.br
- **Sistema de agendamento:** https://agendamentos.marconemontini.com.br

## Visão geral

Página institucional do massoterapeuta Marcone Montini (bairro Horto, Teresina).
As informações dinâmicas — nome, foto, biografia, contatos, endereço e o
catálogo de serviços com preços e durações — vêm da API do sistema de
agendamentos, então preço ou serviço novo aparece no site sem redeploy
(revalidação a cada 5 minutos). O agendamento é feito no sistema próprio,
com sinal de 50% via Pix e o restante presencial; os botões "Agendar
horário" da página levam para lá.

## Stack

- [Next.js](https://nextjs.org) (App Router) + React
- CSS próprio, sem framework de estilos
- Dados via API REST do sistema de agendamentos (Django), consumidos no
  servidor com ISR (`revalidate: 300`)

## Estrutura

```
src/
  app/          rotas, layout, metadados de SEO, sitemap e robots
  components/   seções da página (hero, sobre, serviços, FAQ, localização…)
  data/         conteúdo institucional de reserva (fallback se a API cair)
  lib/          cliente da API (api.js)
public/
  pacotes-assets/   imagens, vídeo, favicons e manifest
```

## Como rodar localmente

```bash
npm install
npm run dev
```

Abra http://localhost:3000.

### Variável de ambiente

| Variável | Descrição | Padrão |
| --- | --- | --- |
| `NEXT_PUBLIC_API_BASE_URL` | Base da API do sistema de agendamentos, sem barra no final | `https://agendamentos.marconemontini.com.br` |

A variável é opcional: sem ela, o padrão acima é usado. Para apontar para
outro ambiente, copie `.env.example` para `.env.local` e ajuste o valor.

## Como publicar

O site é publicado na [Vercel](https://vercel.com), com os domínios
`marconemontini.com.br` e `www.marconemontini.com.br` (o `www` redireciona
para o domínio sem `www`). Resumo:

1. Importar o repositório na Vercel (framework Next.js detectado
   automaticamente).
2. Em **Settings → Domains**, adicionar os dois domínios e copiar os
   registros DNS mostrados para a zona do domínio no Registro.br.
3. Se necessário, definir `NEXT_PUBLIC_API_BASE_URL` em
   **Settings → Environment Variables**.

Nenhum segredo é necessário para rodar ou publicar este projeto.

## Identidade visual

"Força e cuidado": grafite `#262425`, marfim `#f3ede3` e dourado
`#c6a15b`; Cinzel nos títulos, Cormorant Garamond itálica na assinatura e
Inter no texto.

## Crédito

Desenvolvido pela **Primeira Classe Desenvolvimento de Sistemas**.

## Licença

Uso comercial proibido. Todos os direitos reservados — veja o arquivo
[LICENSE](LICENSE). Este repositório não é open source: código, design e
conteúdo não podem ser copiados, distribuídos, modificados ou usados
comercialmente sem autorização prévia e por escrito do titular.
