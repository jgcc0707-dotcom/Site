# Frederik Iced Coffee — cardápio digital

Arquivos:
- `index.html`: página (celular, desktop, modo TV e versão de impressão)
- `cardapio.js`: todos os produtos e preços (edite só aqui)
- `img/`: símbolo da marca, extraído do perfil do WhatsApp Business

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

## Vídeo de fundo
A capa usa o vídeo enviado (café sendo servido numa xícara), comprimido para 720p e 657 KB (`video/cafe-fundo.mp4`, com `cafe-fundo.jpg` de capa). Toca sem som e em loop, e está marcado como "Imagem meramente ilustrativa", porque não é um produto da casa. No celular ocupa a capa inteira, com uma camada escura para o texto ficar legível. No computador ocupa a metade direita. Quem prefere menos movimento vê só a foto parada.

## Fotos e ilustração
Não há fotos de produto: nenhuma foto real das bebidas da casa foi enviada. Imagens de IA não são usadas, e foto de banco mostraria outra bebida, o que engana o cliente. A ilustração vetorial do copo foi trocada pelo vídeo de fundo. Quando a casa mandar fotos reais, elas podem entrar no cardápio.

## Visual
Paleta espresso, latte e azul-gelo. Títulos em Anton, condensados como os do cardápio impresso, com subtítulos cursivos em Yellowtail (como o "Shakes" do impresso). Texto em Inter.

## QR Code (pasta `qrcode/`)
- `qrcode-cardapio.png`: QR em alta resolução com o logo no centro (correção de erro alta; conferido por leitura automática).
- `qrcode-cardapio.svg`: QR vetorial sem logo, para gráfica.
- `cartao-mesa-A6.pdf`: cartão de mesa 10,5 × 14,8 cm, pronto para imprimir. `cartao-mesa.png` é a prévia.
- `cardapio-impresso-A4.pdf`: cardápio físico em 4 páginas A4.
- O QR aponta para https://claude.ai/artifact/UV51PJ1F5aWigV8AF7gCJF. **O artefato precisa estar compartilhado como público ("qualquer pessoa com o link")**, senão o cliente não consegue abrir. Se o link mudar (ex.: domínio próprio), gere o QR de novo.
