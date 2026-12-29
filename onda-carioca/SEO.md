# SEO · Pousada Onda Carioca

O site é uma página única com seções e âncoras (`#quartos`, `#localizacao`...). Para uma pousada com 3 tipos de quarto, isso concentra toda a relevância em um só endereço e carrega mais rápido. A seção 8 explica quando vale abrir páginas separadas.

## 1. Palavras-chave (verdadeiras para a pousada)

A pousada fica em **Cabo Frio**, na Região dos Lagos. Fica a cerca de 150 km da capital, não na cidade do Rio de Janeiro. Por isso, "pousada no Rio de Janeiro" aparece apenas como **estado** ("Cabo Frio, RJ" / "estado do Rio de Janeiro"). Usar esse termo como se fosse a capital atrairia buscas erradas e frustraria o hóspede.

Não tive acesso a ferramentas de volume de busca (Google Keyword Planner, Semrush). A prioridade abaixo vem da intenção e da concorrência típica. Confirme os volumes no Planner antes de anunciar.

| Prioridade | Termo | Onde está no site |
|---|---|---|
| Principal | pousada em Cabo Frio | title, H1, meta description, texto |
| Principal | pousada perto da Praia do Foguete | title, H1, intro, FAQ, arredores |
| Secundária | pousada com piscina em Cabo Frio | description, intro, estrutura |
| Secundária | pousada pet friendly em Cabo Frio | description, FAQ, reserva |
| Secundária | hospedagem em Cabo Frio / Tamoios | intro, localização, schema |
| Secundária | quarto família em Cabo Frio | quartos |
| Cauda longa | pousada Região dos Lagos RJ | intro, FAQ |
| Cauda longa | pousada perto do Aeroporto de Cabo Frio | localização, FAQ |
| Marca | Pousada Onda Carioca | title, schema, todo o site |

**Não usar:** "beira-mar", "pé na areia" e "praia privativa". O anúncio fala em praia privativa, mas a praia fica a 450 m. Também não usar "café da manhã incluso", que não consta no anúncio.

## 2. O que já está implementado no `index.html`

- **Title (61 caracteres):** "Pousada em Cabo Frio perto da Praia do Foguete | Onda Carioca"
- **Meta description (≈160 caracteres):** traz piscina, 450 m da praia, tipos de quarto, pets e a chamada para reservar pelo WhatsApp.
- **Títulos:**
  - **H1 único:** "Pousada em Cabo Frio · Praia do Foguete". A frase "Onde o dia termina em água azul" continua como título visual, mas não é H1.
  - **H2:** um por seção (11).
  - **H3:** um por quarto, atração e card (14).
  - **Rodapé:** sem cabeçalhos soltos.
- **Canonical, robots, theme-color e geo-tags:** coordenadas do anúncio, -22.917404, -42.038408.
- **Open Graph + Twitter Card:** imagem de 1200×630 (`img/og-onda-carioca.jpg`) com a piscina.
- **Schema.org (JSON-LD):**
  - `WebSite` e `WebPage`.
  - `LodgingBusiness` com endereço, coordenadas, telefone, check-in e check-out, `petsAllowed` e 13 `amenityFeature` (só as do anúncio).
  - `FAQPage` com as 8 perguntas, gerado do CONFIG.
  - A nota (`aggregateRating`) ficou **de fora de propósito**. O Google não permite marcar avaliações de terceiros (Booking/Google) no próprio site.
- **Conteúdo legível pelo Google sem JavaScript:** quartos, galeria, comodidades, arredores e FAQ saem escritos no HTML (pré-renderizados).
- **Imagens:**
  - Nomes descritivos (`piscina-cascata`, `quarto-familia`...) e ALT em todas.
  - **AVIF** com fallback **WebP**, em 2 tamanhos cada (`srcset`).
  - `width`/`height` declarados (sem salto de layout), `loading="lazy"` abaixo da dobra e `preload` + `fetchpriority` na foto da capa.
- **Links internos:**
  - menu;
  - texto da intro → quartos, arredores e localização;
  - botões "Consultar este quarto" → formulário com o quarto já escolhido;
  - FAQ → WhatsApp.
- **Arquivos na raiz:** `sitemap.xml` (com imagens) e `robots.txt`.
- **Core Web Vitals:** teste em iPhone 13 com rede 4G simulada.
  - LCP 0,7 s (bom é abaixo de 2,5 s).
  - CLS 0,000 (bom é abaixo de 0,1).
  - Sem bibliotecas externas; só as fontes do Google, com `preconnect` e `display=swap`.
- **GA4 pronto:**
  - Basta colocar o ID em `CONFIG.ga4`. Vazio, nada é carregado.
  - Cada clique em link do WhatsApp gera o evento `generate_lead`, que pode virar **conversão**.

## 3. Antes de publicar (troca de domínio)

O endereço `https://www.pousadaondacarioca.com.br/` é um **exemplo**. Verifique se ele está livre no registro.br. Depois, troque pelo domínio real em:
- `index.html`: canonical, og:url, og:image, twitter:image e JSON-LD (buscar e substituir);
- `sitemap.xml`;
- `robots.txt`.

Se mudar textos, quartos ou FAQ no `CONFIG`, rode `node ferramentas/prerender.js` com o servidor local aberto. Assim, o HTML estático e o FAQ do schema acompanham.

## 4. Google Search Console

1. Acesse search.google.com/search-console → **Adicionar propriedade** → **Domínio**.
2. Copie o registro TXT e cole no DNS do domínio (registro.br → DNS). Outra opção é o método "Prefixo de URL", com a meta `google-site-verification`, que já está comentada no `<head>`.
3. Em **Sitemaps**, envie `sitemap.xml`.
4. Em **Inspeção de URL**, peça a indexação da página inicial.
5. Valide os dados estruturados em search.google.com/test/rich-results.

## 5. Google Analytics 4

1. Acesse analytics.google.com → **Criar propriedade** → **Fluxo de dados da Web** → copie o ID `G-XXXXXXXXXX`.
2. Cole o ID em `CONFIG.ga4` no `index.html`.
3. Em **Administrador → Eventos**, marque `generate_lead` como **evento principal (conversão)**. Assim você vê quantas consultas de reserva o site gerou.
4. Se o site for usado no Brasil com cookies de análise, acrescente um aviso de privacidade (LGPD).

## 6. SEO local (o que mais traz reserva direta)

1. **Perfil da Empresa no Google:** a pousada já tem perfil (4,4, com 104 avaliações).
   - Coloque o site no campo "Site" e o link do WhatsApp em "Reservas".
   - Confira se a categoria é "Pousada".
   - Use o mesmo nome, endereço e telefone do site (NAP idêntico).
2. **Fotos no perfil:** publique as fotos reais com frequência. Responda todas as avaliações.
3. **Mais avaliações no Google:** depois do check-out, mande o link curto de avaliação pelo WhatsApp.
4. **Consistência:** Booking, Airbnb, TripAdvisor, Instagram e Facebook devem ter o mesmo nome, endereço e telefone, com link para o site.
5. **Instagram:** colocar o link do site na bio. Hoje o rodapé não tem Instagram porque o perfil oficial não foi confirmado.

## 7. Conteúdo que pode crescer (só com informações reais)

- História verdadeira da casa e de quem recebe os hóspedes, com autorização.
- Fotos de cada quarto específico, com a quantidade real de cada tipo.
- Políticas confirmadas: taxa de pet, estadia mínima em feriados, horários.
- Depoimentos escritos **com autorização** dos hóspedes ou copiados do Google com o nome da fonte.

## 8. Quando abrir páginas separadas

Só vale com conteúdo próprio suficiente. Por exemplo, um guia real e útil de Cabo Frio escrito pela pousada, ou páginas de quarto com fotos e descrições exclusivas. URLs sugeridas, curtas e descritivas:
- `/quartos/quarto-familia`
- `/guia/praia-do-foguete`
- `/como-chegar-cabo-frio`

Cada página precisa de title, description, canonical e uma linha no sitemap. Páginas finas, repetidas só para ter palavras-chave, prejudicam o site.
