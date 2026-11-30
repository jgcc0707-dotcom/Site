# Tramonti Pizza Delivery — site oficial

Site comercial da **Tramonti Pizza Delivery** (Presidente Prudente – SP): cardápio digital com
filtros e busca, carrinho completo e envio do pedido formatado para o WhatsApp da casa.

- **Stack:** React 18 · TypeScript · Vite · Tailwind CSS · Framer Motion · React Router · lucide-react
- **Tipografia:** Bodoni Moda (títulos) + Manrope (textos), servidas localmente (sem Google Fonts)
- **Páginas:** `/` · `/cardapio` · `/a-casa` · `/galeria` · `/contato` (+ 404) · `/admin` (painel do cardápio)

## Destaques

- **Identidade visual da Tramonti**: paleta e logotipo vetorizados a partir da marca oficial
  (painel vermelho, moldura verde, forno de tijolos e chama), filetes tricolores.
- **Pizza meio a meio** com regra de preço configurável (sabor mais caro ou média) e foto dividida.
- **Repetir último pedido** com um toque.
- **Painel do cardápio** (`/admin`): edita categorias, produtos, preços, fotos, destaques e meio a
  meio no navegador, com prévia ao vivo, revisão de erros e exportação do `cardapio.json`.
- **Brasas animadas** no hero (canvas leve, pausa fora da tela, respeita "reduzir movimento").
- FAQ com Schema.org `FAQPage`, faixa do Instagram, transições entre páginas.

## Comandos

```bash
npm install
npm run dev        # desenvolvimento em http://localhost:5173
npm run build      # build de produção + pré-renderização + sitemap (gera dist/)
npm run preview    # serve o build localmente
npm run images     # otimiza fotos novas de assets/photos/ (AVIF + WebP)
```

`npm run build` usa o Playwright (se instalado) para pré-renderizar cada rota em HTML estático:
título, descrição, Open Graph e JSON-LD de cada página ficam no HTML para buscadores e redes
sociais, e a página aparece antes do JavaScript carregar. Sem Playwright, o build continua e
publica as rotas como SPA (`npm i -D playwright && npx playwright install chromium` habilita).

## O que editar (sem mexer nos componentes)

### 1. Cardápio — `public/cardapio.json`

O cardápio é carregado em tempo de execução, então **editar o JSON atualiza o site sem novo
build** (o build seguinte também o embute nas páginas, para SEO).

> ⚠️ O arquivo atual é um **cardápio de demonstração** (`"status": "exemplo"`): os sabores são
> clássicos genéricos e **todos os preços estão como `null` ("Sob consulta")** — nenhum valor foi
> inventado. Substitua pelo cardápio oficial e troque `"status"` para `"oficial"`; o aviso de
> demonstração some do site e da mensagem do WhatsApp.

```jsonc
{
  "status": "oficial",            // "exemplo" exibe o aviso de demonstração
  "updatedAt": "2026-12-01",
  "notice": "",                    // aviso exibido no topo do cardápio quando status = exemplo
  "categories": [
    { "id": "tradicionais", "name": "Pizzas Tradicionais", "description": "…" }
  ],
  "products": [
    {
      "id": "margherita",                  // único, sem espaços/acentos
      "category": "tradicionais",          // id de uma categoria
      "name": "Margherita",
      "description": "…",
      "ingredients": ["Molho de tomate", "Muçarela", "Manjericão"],
      "image": "margherita-napoletana",    // nome do arquivo em assets/photos (sem extensão) ou URL
      "sizes": [
        { "id": "media",  "label": "Média",  "detail": "6 fatias", "price": 59.9 },
        { "id": "grande", "label": "Grande", "detail": "8 fatias", "price": 74.9 }
      ],
      "tags": ["vegetariana"],             // opcional — "vegetariana" exibe selo
      "featured": true,                    // opcional — aparece em "Escolhas da casa" na home
      "available": true                    // opcional — false mostra "Indisponível"
    }
  ]
}
```

Preço `null` = "Sob consulta" (o carrinho aceita e avisa "a confirmar"). Itens com erro no JSON
são ignorados (e listados no console em modo dev) — um erro de digitação não derruba o site.
Categorias sem produtos não aparecem.

### 1b. Painel do cardápio — `/admin`

Acesse `seusite.com.br/admin` (fica fora do menu e bloqueado para buscadores). Edite tudo em
formulários; o rascunho fica salvo no aparelho. Ao terminar, **Baixar cardapio.json** e substitua
o arquivo `public/cardapio.json` na hospedagem. O painel aponta erros antes de exportar.

### 1c. Meio a meio — no `cardapio.json`

```jsonc
"halfAndHalf": {
  "enabled": true,
  "groups": [["tradicionais", "especiais"], ["doces"]], // categorias combináveis entre si
  "pricing": "maior"                                     // "maior" (sabor mais caro) ou "media"
}
```

### 2. Dados da casa, horários e pagamentos — `src/config/site.ts`

Endereço, telefones, WhatsApp que recebe os pedidos (`551832227172`), Instagram, links de mapa,
**formas de pagamento** (lista `payments`) e **horários**.
Os horários estão vazios de propósito (não foram informados): enquanto `openingHours` estiver
vazio, o site mostra "Consulte nossos horários" com links para telefone e WhatsApp. Ao preencher,
aparecem automaticamente a tabela semanal, o destaque do dia, o selo "Aberto agora / Fechado"
e o `openingHoursSpecification` no Schema.org:

```ts
openingHours: [
  { days: [2, 3, 4, 5, 6, 0], opens: '18:00', closes: '23:30' }, // 0 = domingo; aceita virar a meia-noite
],
```

### 3. Fotografias — `assets/photos/` + `src/data/gallery.ts`

As fotos atuais são **imagens ilustrativas** do Unsplash (licença gratuita para uso comercial),
escolhidas para o conceito. Para usar fotos reais da Tramonti:

1. coloque os arquivos em `assets/photos/` (ex.: `forno-tramonti.jpg`);
2. rode `npm run images` — gera AVIF/WebP em 480/960/1600 px e o manifesto com dimensões;
3. use o nome do arquivo (`forno-tramonti`) no cardápio, na galeria (`src/data/gallery.ts`,
   remova `illustrative: true`) ou nos componentes.

### 4. Domínio — variável `VITE_SITE_URL`

Canonical, Open Graph, sitemap, robots e Schema.org usam a URL definitiva. Defina antes do build
(veja `.env.example`); o padrão provisório é `https://www.tramontipizzadelivery.com.br`.

## Como o pedido funciona

1. Cliente escolhe produto → tamanho, quantidade e observação (diálogo do produto).
2. Carrinho (persistido no navegador): alterar quantidade/tamanho/observação, remover com
   "desfazer", limpar com confirmação, subtotal e resumo.
3. Etapa 2: nome, telefone, entrega ou retirada, endereço, forma de pagamento (Pix, cartão ou
   dinheiro com troco — **pagos na entrega/retirada**) e observações gerais, com validação.
4. "Enviar pedido pelo WhatsApp" abre `wa.me/551832227172` com a mensagem formatada. Não há
   pagamento online: a casa confirma valores, taxa de entrega e prazo pela conversa.

## Arquitetura

```
src/
  config/        site.ts (dados da casa, horários, SEO) · navigation.ts
  modules/
    menu/        tipos, validação e carregamento do cardápio (cache + revalidação)
    cart/        CartContext (reducer + localStorage), tipos, mensagem do WhatsApp
  components/
    ui/          Button, Picture (AVIF/WebP + placeholder), Dialog acessível, Toast, Field…
    layout/      Header, Footer, Hours, Layout (skip link, foco, scroll)
    cart/        CartDrawer, CartItemRow, CartButton, FloatingCartBar
    menu/        ProductCard (+ skeleton), ProductDialog
    gallery/     Lightbox (teclado, gesto de arrastar, URL compartilhável)
    sections/    Hero, Marquee, BrandIntro, FeaturedMenu, HowToOrder, GalleryTeaser, VisitUs…
  pages/         uma por rota (carregadas sob demanda, exceto a home)
  data/          gallery.ts · images.generated.json (gerado)
scripts/         optimize-images · brand-assets (ícones/OG) · prerender (HTML + sitemap)
```

## Qualidade verificada

- **Fluxo completo testado de ponta a ponta** (desktop e mobile): busca, filtros, diálogo de
  produto, adicionar, alterar quantidade/tamanho, remover/desfazer, validação, máscara de
  telefone, mensagem do WhatsApp e limpeza do pedido.
- **Acessibilidade:** Lighthouse 100 em todas as páginas; navegação por teclado (skip link, foco
  preso em diálogos, Esc, retorno de foco), `prefers-reduced-motion` respeitado.
- **SEO:** Lighthouse 100; metadados e Open Graph por página, Schema.org `Restaurant` e
  `BreadcrumbList`, sitemap, robots, URLs amigáveis.
- **Performance:** imagens AVIF/WebP responsivas com dimensões reservadas e lazy loading,
  pré-renderização + hidratação, preload da imagem LCP, fallbacks de fonte com métricas
  ajustadas (CLS ≈ 0). Desktop: Lighthouse 98–100, LCP < 1,2 s.

## Hospedagem

Qualquer hospedagem estática serve a pasta `dist/` (Vercel, Netlify, Cloudflare Pages…).
`vercel.json` e `public/_headers` já definem cache longo para imagens/JS e revalidação do
`cardapio.json`. Ative compressão (gzip/brotli) — padrão nesses serviços.
