# Pizzaria Delícias da Jú — Cardápio digital

Site estático (HTML, CSS e JS puros), feito primeiro para celular. Os pedidos são montados no carrinho e enviados prontos pelo WhatsApp (5519978230336).

## Arquivos
- `index.html`: página, estilos e lógica (carrinho, busca, horário, envio).
- `cardapio.js`: **todos os dados**. É o único arquivo a editar para mudar preços, produtos, horário, pagamentos ou taxa de entrega.
- `img/`: logo extraído do cardápio oficial, ícone, imagem de compartilhamento (og.jpg) e posters do vídeo.
- `video/`: vídeo de fundo (vertical e horizontal), sem áudio, rotulado "Vídeo meramente ilustrativo".
- `testes/auditoria.test.js`: auditoria automática de preços, fluxo do pedido e layout.

## Origem dos dados
- Produtos, ingredientes, tamanhos e preços: PDF oficial do cardápio (10 páginas), transcritos sem arredondar.
- Contato, endereço e horário: Instagram e WhatsApp Business da pizzaria.

## A confirmar com a pizzaria
1. **Autorização** para usar nome, logo e cardápio antes de divulgar.
2. **Instagram:** o print mostra @deliiciasdaju_ e o briefing diz @deliciasdajuu__. O site usa o do print.
3. **Sexta-feira:** o WhatsApp Business mostra 23:00–23:30, provável erro de digitação. O site usa 18h–23h30.
4. **Calabresa:** no PDF a descrição é só "Orégano".
5. **Pagamento:** o PDF lista Pix, Visa, Mastercard, Hipercard e Elo. Não diz se aceita dinheiro, nem se é débito ou crédito.
6. **Taxa de entrega e área atendida:** no site aparece "a confirmar no WhatsApp". Para preencher, altere `taxaEntrega` em `cardapio.js`.
7. **Link do iFood:** hoje aparece só como texto.
8. **Bebidas:** a página 10 do PDF traz 13 bebidas que não estavam na lista do briefing. Todas foram incluídas.

## Rodar e testar
```
python3 -m http.server 8767   # dentro desta pasta
node testes/auditoria.test.js
```
