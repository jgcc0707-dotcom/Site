# Frederik Iced Coffee — cardápio digital

Arquivos:
- `index.html`: página (celular, desktop, modo TV e versão de impressão)
- `cardapio.js`: todos os produtos e preços (edite só aqui)
- `img/`: símbolo da marca, extraído do perfil do WhatsApp Business

## Pedido (sem entrega, retirada no balcão)
- Cada item tem um botão **+**. Frappuccinos pedem "com café" ou "sem café". Soda Italiana e Shake Proteico pedem o sabor.
- A sacola mostra itens, quantidades e total. O cliente informa o nome (obrigatório) e, se quiser, uma observação (ex.: qual Red Bull).
- "Enviar pedido ao balcão" abre o WhatsApp do balcão, (81) 9533-1875, com a mensagem pronta: código do pedido, nome, itens, opções, total e "retirar no balcão (sem entrega)". O balcão recebe e já prepara.
- Sucos Havaianos entram como "valor a confirmar", porque não têm preço no impresso.
- Fora do horário (7h às 23h), a sacola avisa que a loja está fechada.
- O WhatsApp precisa estar aberto no celular ou computador do balcão para ver os pedidos.

## Três versões em uma página
- **Celular (vertical):** abre normalmente. Tem busca, categorias fixas no topo e o status "aberto/fechado" no horário de Recife.
- **Tela horizontal (TV/monitor):** botão "Modo TV" no rodapé, ou o endereço com `?tv=1`. Alterna 2 telas a cada 15 s. Esc sai.
- **Impressão:** botão "Imprimir / salvar PDF" ou Ctrl+P. A4, 4 páginas, fundo branco.

## Transcrição
Os 70 itens com preço foram conferidos um a um em recortes ampliados das fotos do cardápio impresso. O teste `testes/cardapio.test.js` compara cada preço da tela com essa lista.

## Pendências: confirmar com o estabelecimento antes de usar
1. **Autorização** para usar nome, logo e cardápio (a página mostra o aviso "Prévia". Para tirar, mude `previa: false` em `cardapio.js`).
2. **Bebidas (latas):** os preços no impresso estão ilegíveis na foto. A página mostra "Consulte no balcão".
3. **Sucos Havaianos:** o impresso não mostra preço. A página mostra "Consulte".
4. **Salgados e Sobremesas:** o impresso não lista itens nem preços. A página só traz o texto original.
5. **Volumes dos cafés quentes** (ex.: 200 ml, 240 ml): aparecem pequenos demais na foto para ler com certeza, por isso foram omitidos.
6. **Cold Brew "by Nay Dias":** a assinatura foi omitida da página por ser nome de pessoa. Incluir se o dono quiser.
7. **Endereço e Instagram:** não informados. Não foram colocados.
8. "lacreme" foi mantido como está escrito no impresso.

## Fotos e ilustração
Não há fotos de produto: nenhuma foto real das bebidas da casa foi enviada. Imagens de IA não são usadas, e foto de banco mostraria outra bebida, o que engana o cliente. A capa usa uma ilustração vetorial de um copo de iced coffee com o símbolo da marca, desenhada em código (SVG) e marcada como "Ilustração". Quando a casa mandar fotos reais, elas podem entrar no cardápio.

## Visual
Paleta espresso, latte e azul-gelo. Títulos em Anton, condensados como os do cardápio impresso, com subtítulos cursivos em Yellowtail (como o "Shakes" do impresso). Texto em Inter.
