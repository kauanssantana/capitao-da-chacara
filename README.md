# Barbearia Capitão da Chácara — site institucional

Site em Angular 22 (componentes standalone, SCSS), pré-renderizado como HTML estático.

## Rodar no computador

```bash
npm install      # só na primeira vez
npm start        # abre em http://localhost:4200
```

## Gerar a versão para publicar

```bash
npm run build
```

O site pronto fica em `dist/capitao-da-chacara/browser/`. É só enviar o conteúdo dessa pasta para
qualquer hospedagem de site estático (Netlify, Vercel, Hostinger, GitHub Pages…).

## Onde editar

| O quê | Arquivo |
| --- | --- |
| Telefones/WhatsApp, endereço, links, avaliação, ano de fundação, crédito do rodapé | `src/app/data/site.data.ts` → `SITE` |
| Menu | `src/app/data/site.data.ts` → `NAV_ITEMS` |
| Serviços (6 cards) | `src/app/data/site.data.ts` → `SERVICES` |
| Preços, destaque, cortesias e formas de pagamento | `src/app/data/site.data.ts` → `PRICE_LIST`, `FEATURED_SERVICE`, `PERKS`, `PAYMENT_METHODS` |
| Horários | `src/app/data/site.data.ts` → `OPENING_HOURS` |
| Galeria (fotos) | `src/app/data/site.data.ts` → `GALLERY` |
| Diferenciais e itens "a bordo" | `src/app/data/site.data.ts` → `HIGHLIGHTS`, `ON_BOARD` |
| Equipe (nomes, frases, retratos) | `src/app/data/site.data.ts` → `TEAM` |
| Perguntas frequentes | `src/app/data/site.data.ts` → `FAQ` |
| Link de todos os botões de agendar | `src/app/data/site.data.ts` → `SITE.bookingUrl` |
| Depoimentos | `src/app/data/site.data.ts` → `TESTIMONIALS` |
| Cores, fontes, espaçamentos | `src/styles/_tokens.scss` |
| Título e descrição para o Google / WhatsApp | `src/index.html` |

## Colocando as fotos

1. Salve a foto em `public/img/` (de preferência `.webp`, até ~300 KB).
2. **Galeria:** no item correspondente de `GALLERY`, adicione `src: 'img/nome-da-foto.webp'`.
3. **Outros blocos** (fachada, Capitão): no HTML do componente, adicione
   `src="img/nome-da-foto.webp"` ao `<app-photo-placeholder>`.

As fotos da galeria têm versões menores (`-480.webp` e `-640.webp`) listadas em
`src/app/data/photo-widths.ts`, e o navegador escolhe a mais leve para cada tela. Uma foto nova
funciona sem isso; ela só é baixada sempre no tamanho original. Ao **trocar** uma foto mantendo o
nome, apague a linha dela em `photo-widths.ts`, senão as versões menores antigas continuam aparecendo.

Enquanto não houver `src`, o bloco tracejado dourado continua aparecendo com a legenda do que vai ali.

## Estrutura

```
src/
├─ app/
│  ├─ components/   ← uma pasta por seção (header, hero, origin, mission, services,
│  │                   pricing, gallery, highlights, team, testimonials, faq, location, footer, whatsapp-float, book-bar)
│  ├─ shared/       ← peças reutilizáveis: ícones, bloco de foto, divisor de corda,
│  │                   título de seção, ilustrações (leme, bússola, navio), animações
│  └─ data/         ← textos e informações editáveis
└─ styles/          ← variáveis globais (cores, fontes, espaçamento), botões, base
```

Bibliotecas: **GSAP** (leme girando com a rolagem, bússola) e **Swiper** (carrossel de depoimentos),
ambas carregadas só quando necessárias.
As fontes (Cinzel, Inter, Playfair Display) ficam em `public/fonts/`, sem depender do Google Fonts.
