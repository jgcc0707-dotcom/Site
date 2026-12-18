# Site CB Barão Geraldo

Site estático (HTML + CSS + JS, sem dependências). Para abrir, basta o `index.html`.

## Arquivos
- `index.html`: layout, seções, modal de pedido e mensagens do WhatsApp.
- `cardapio.js`: **todo o conteúdo editável**: produtos, preços, tamanhos, alergênicos, adicionais, horários, links e avaliações.
- `img/`: fotos (recortadas do cardápio em PDF e do Instagram da CB).
- `robots.txt` e `sitemap.xml`: troque `SEU-DOMINIO` pelo domínio final.

## Como alterar o cardápio
Abra `cardapio.js` e edite o item em `PRODUTOS`:
- preço único: `p: 25.9`
- vários tamanhos: `sizes: [['120ml', 13.9], ['240ml', 15.9]]`
- alergênicos: `al: ['ovo', 'soja', 'leite', 'gluten', 'amendoim', 'corantes', 'noz']`
- sem foto: remova `img` (aparece um ícone no lugar)

## Antes de publicar
1. Autorização da CB para usar nome, logo, fotos e avaliações.
2. Confirmar horário (o Google Maps mostra "Fecha 21:00"; o site usa 08–18h).
3. Endereço completo (para o mapa e os dados estruturados).
4. Apontar o domínio, adicionar `<link rel="canonical">` e `og:url` com ele e atualizar `robots.txt` e `sitemap.xml`.

## Painel administrativo
Num site estático, um painel com login precisa de um backend (Supabase, Firebase ou um CMS como Decap).
Hoje a edição é feita no `cardapio.js`.
