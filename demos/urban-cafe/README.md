# Urban Café — site premium

Site estático (HTML/CSS/JS, sem build). Abra `index.html` ou publique a pasta.

- `config.js` — dados da casa: endereço, horários, Instagram, WhatsApp/telefone (vazios = ocultos), texto institucional.
- `menu-data.js` — cardápio completo (22 categorias, 138 itens), extraído do cardápio online oficial (urbancafe.saipos.com). Edite nome, desc, preco, foto.
- `img/menu/` — fotos oficiais dos itens do cardápio (120). Itens sem foto no cardápio aparecem sem imagem.
- `preview.html` — versão para o preview (gerada do index; mapa como cartão de link).

Pendências com a casa: WhatsApp/telefone oficiais, horário de segunda-feira, texto “Nossa essência” oficial (campo `historia`).
O cardápio Saipos mostra “Rua Rio Claro, 10”; o site usa o endereço informado (Av. Quatorze de Setembro, 1350) — confirmar.

## Pedidos pelo site
Sacola com quantidade e observação por item → checkout (retirada na loja; nome, horário, pagamento na retirada: PIX/transferência, dinheiro, crédito ou débito — conforme o cardápio online oficial) → mensagem pronta no WhatsApp `config.whatsapp`.
O número configurado é o que aparece no perfil do Google (+55 18 99777-9344): confirmar com a loja. Se `whatsapp` ficar vazio, o botão finaliza no cardápio online (Saipos) e copia o pedido.
