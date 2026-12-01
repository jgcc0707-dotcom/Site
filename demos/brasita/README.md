# Brasita Pizzaria Delivery — site

Nova versão do site de https://brasitapizzaria.com/ (fonte oficial de todos os dados).

- **Dados**: `src/data/cardapio.json` (86 pizzas + 11 bebidas, extraídos do site original) e `src/data/brasita.ts`
  (endereço, telefone/WhatsApp, horários, Instagram, avaliações). Conferência automática: 112 itens, 0 divergências.
- **Pedido**: carrinho com tamanho Broto/Grande, quantidades, observações, entrega/retirada e envio ao WhatsApp (18) 3908-3800.
  Sem pagamento online.
- **Google Maps**: mapa incorporado com o estabelecimento no endereço exato; "Como chegar" usa Maps URLs
  (rota a partir da localização do visitante). Opcional: `VITE_GOOGLE_MAPS_EMBED_KEY` (Maps Embed API) — ver `.env.example`.

```bash
npm install && npm run dev
```
