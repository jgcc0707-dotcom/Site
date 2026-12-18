# Pizzaria Calabria Gourmet — cardápio digital

- `index.html`: página (layout, carrinho, envio pelo WhatsApp).
- `cardapio.js`: **todos os dados**. Para mudar preço, sabor, horário, taxa de entrega ou formas de pagamento, edite só este arquivo.
- `img/`: logo (recortado do panfleto), mapa (Google Maps) e capas do vídeo. O cardápio não usa fotos.
- `video/`: vídeo de fundo do topo (vertical no celular, horizontal no computador), meramente ilustrativo.
- Promoção: de terça a quinta, o preço de R$ 48 é aplicado no tamanho família dos 5 sabores (`CONFIG.promo.tamanho`).

## A confirmar com a pizzaria antes de divulgar
1. Autorização para usar nome, logo, cardápio e avaliações.
2. Horário de fechamento (perfil: 23h30; artes e WhatsApp: 23h). Hoje o site mostra "a partir das 18h".
3. Formas de pagamento: o panfleto só mostra as bandeiras (Visa, Mastercard, Elo, Hipercard). Pix e dinheiro só entram depois de confirmados (em `CONFIG.pagamentos`).
4. Taxa de entrega (`CONFIG.taxaEntrega`, hoje "a confirmar").
5. Tamanho da pizza promocional de R$ 48,00 (terça a quinta).
6. Confirmar que a promoção de R$ 48 é no tamanho família.
