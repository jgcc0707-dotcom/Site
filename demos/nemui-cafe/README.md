# Nemui Café · ねむいカフェ — cardápio digital

Site estático (HTML, CSS e JavaScript, sem build). Publique a pasta inteira em qualquer hospedagem estática (Netlify, Cloudflare Pages, GitHub Pages).

## Configurar
Edite `data.js`:
- `config.whatsapp` — só dígitos com 55 + DDD (ex.: `5518999999999`). Vazio = botão de WhatsApp escondido.
- `config.instagram`, `config.endereco`, `config.horarios` — vazios ficam escondidos (a seção "Visite" só aparece quando houver algo).
- Produtos, preços e descrições: lista `categorias`.

## Fotos
Fotos atuais são **ilustrativas** (Unsplash, licença livre) e marcadas como tal. Para usar fotos oficiais: coloque o arquivo em `img/` (WebP, ~900 px) e aponte `foto: 'nome-do-arquivo'` no produto. Produtos sem foto usam ilustrações em traço (`illustrations.js`).

## Fidelidade ao cardápio impresso
Textos seguem o cardápio de papel: Café coado "Método V60"; Espresso duplo "50 ml"; Cappuccino Nemui "Adoçado e cremoso (contém cacau e canela)"; Mocha com "caramelo de missô". No Americano o papel traz "(20ml)" — provável erro de digitação, por isso o volume foi omitido até a casa confirmar.

## Pedido presencial (QR Code na mesa)
Ligado em `config.pedidoPresencial`. O cliente escolhe os itens (com calda do mocha, sabor da soda, leite de aveia, observação e quantidade), informa o nome e a mesa e finaliza. Aparece uma **tela do pedido com código** para mostrar no balcão; se `config.whatsapp` estiver preenchido, também pode enviar o pedido ao balcão pelo WhatsApp. O pagamento é no caixa (`config.pagamento`).
- QR Code por mesa: use o link com `?mesa=NÚMERO` (ex.: `https://seusite/?mesa=4`) — a mesa já vem preenchida.
- Não existe envio automático para um sistema da loja: o pedido só é preparado depois de confirmado no balcão. Para receber pedidos num painel/impressora, é preciso um backend (ex.: Supabase).
