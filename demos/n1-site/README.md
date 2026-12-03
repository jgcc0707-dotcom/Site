# Site institucional + cardápio — Pizzaria & Choperia Nº 1

Site estático (HTML, CSS e JS puros). Publique a pasta em Netlify, Cloudflare Pages ou similar.

- Conteúdo em `data.js`: categorias e itens do cardápio oficial (PDF da casa).
- **Preços:** o cardápio oficial não traz preços. Preencha `preco` (ex.: `59.9`) em cada item para exibir; `null` = sem preço.
- **Contato:** `whatsapp`, `telefone`, `cidade`, `horarios` em `config`. Vazio = escondido. Com WhatsApp, o pedido abre pronto no WhatsApp; sem ele, o pedido é copiado.
- Fotos em `img/`. Pizzas, doces e pratos com foto vêm do PDF da casa; o restante (hero, ambiente, coquetéis, galeria) são imagens ilustrativas do Unsplash, marcadas no site.
