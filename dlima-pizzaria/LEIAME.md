# D'Lima Pizzaria — Cardápio digital e pedidos

Site de uma página (HTML, CSS e JavaScript puros, sem dependências). Funciona em qualquer hospedagem estática: Vercel, Netlify, GitHub Pages ou servidor próprio.

## Arquivos

| Arquivo | O que é |
|---|---|
| `index.html` | Página completa: início, atendimento, cardápio, carrinho, pedido, avaliações e contato |
| `cardapio.js` | **Todos os dados**: contato, horário, pagamentos, bordas, sabores, preços, bebidas e avaliações |
| `img/` | Logo original (recortada do cardápio oficial), ícone e imagem de compartilhamento |
| `testes/fluxo-pedido.test.js` | Teste automático (Playwright) do fluxo completo |
| `ARQUITETURA.md` | Próxima fase: Next.js + API oficial do WhatsApp Business |

## Rodar no computador

```bash
cd dlima-pizzaria
python3 -m http.server 8766
# abrir http://localhost:8766
```

## Testar

Com o servidor acima rodando e o Playwright instalado (`npm i -D playwright`):

```bash
node testes/fluxo-pedido.test.js
```

O teste simula celular (iPhone 13), tablet e computador, em horário aberto (sexta 20h30) e fechado (segunda e sábado de manhã). Ele confere:
- indicador aberto/fechado e mensagem de fora do horário;
- ausência de rolagem lateral;
- produto com tamanho, borda e quantidade;
- "Seja Você o Pizzaiollo" com no máximo 6 sabores;
- bebidas e porções;
- cálculo do subtotal, adicionais e total;
- validação do formulário;
- bloqueio do envio até o cliente marcar que conferiu o resumo;
- texto da mensagem do WhatsApp;
- tela de pedido enviado;
- carrinho salvo ao recarregar;
- atendimento e busca.

Último resultado: todos os passos ok, nenhum erro de JavaScript.

## Publicar

- **Vercel / Netlify:** arrastar a pasta `dlima-pizzaria` no painel, ou conectar o repositório e definir a pasta raiz como `dlima-pizzaria`. Não há build.
- **Domínio próprio:** apontar o DNS do domínio (ex.: `dlimapizzaria.com.br`, cerca de R$ 40/ano no Registro.br) para a hospedagem.
- O site é estático: não há chave de API, senha ou banco de dados no código.

## Atualizar preços ou sabores

Editar somente `cardapio.js`:
- Pizzas: `["nº", "Nome", "Ingredientes", [P, M, G]]`.
- Taxa de entrega: `CONFIG.taxaEntrega`. Com o valor `null`, a página mostra "a confirmar".
- Formas de pagamento: `CONFIG.pagamentos`.

## Origem das informações

- **Cardápio, preços, bordas e regras:** catálogo oficial do WhatsApp Business da pizzaria, lido quadro a quadro na gravação de tela de 18/12/2026. As regras são: "Pagamento somente à vista", "Não aceitamos cheque", Visa/Mastercard e "Preços sujeitos a alteração".
- **Nota 4,6 (305 avaliações) e as 2 avaliações 5★:** perfil do Google na gravação de tela. Os textos são os originais.
- **Recomendação de 100% (56 avaliações):** página do Facebook.
- **Horário, telefones e Instagram:** WhatsApp Business, cardápio e Facebook.

## Pendências — confirmar com a pizzaria antes de publicar

1. **Autorização** para usar nome, logo, cardápio e avaliações.
2. **Taxa de entrega** e bairros atendidos. Hoje aparece "a confirmar".
3. **Retirada no local.** Hoje aparece como "a confirmar".
4. **Formas de pagamento:** o cardápio só cita Visa e Mastercard e "à vista". Falta saber:
   - se aceita dinheiro com troco (incluído como opção);
   - se aceita Pix;
   - se o cartão é de débito ou crédito.
5. **Link oficial do Facebook.** Não foi encontrado na busca, por isso não há link do Facebook na página.
6. **CEP:** o Google mostra 19804-737 e o Facebook 19807-806. Nenhum dos dois foi publicado.
7. **Fotos dos produtos:** não existem fotos oficiais. O cardápio usa só descrição; nenhuma imagem foi gerada por IA.
8. **Item 29.1:** aparece no cardápio só como "Escarola", com bacon. No site ficou "Escarola (com bacon)".
9. **Calzone 4 Queijos:** os ingredientes impressos são mussarela, cheddar, requeijão Scala, pepperoni e azeitona. Foram mantidos como estão.
10. **Uma avaliação 5★ não foi publicada (Hozu).** Ela comenta a aparência de uma funcionária e cita sabores que não estão no cardápio (abacaxi e açaí).
