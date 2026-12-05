# Eco Café — site

Mesmo modelo do site do Urban Café (tela de carregamento, selo girando, destaques, experiência, cardápio com sacola, galeria, avaliações, Instagram, localização e contato), com as cores e os dados da Eco Café.

Site estático (HTML/CSS/JS). Abra `index.html` ou publique a pasta em qualquer hospedagem.

## Fontes dos dados
- Cardápio, descrições, preços, fotos, endereço e WhatsApp: cardápio oficial https://ecocafepp.cloudfy.net.br/home (sistema Cloudfy).
- Horários e números do Instagram: perfil @ecocafepp.

## Pendente de confirmação com a loja
- WhatsApp `(18) 99165-7057`: é o número cadastrado no sistema oficial de cardápio. Confirmar que recebe pedidos.
- iFood: link oficial não confirmado. Preencha `ifood` em `config.js` para mostrar o botão.
- Logotipo: o arquivo usado é uma releitura vetorial (`img/logo-eco.svg`). Substitua pelo arquivo oficial.
- Formas de pagamento, taxa e área de entrega: não informadas. O pedido diz "a combinar".
- Avaliações e nota do Google: preencha `google` e `avaliacoes` em `config.js` somente com dados reais copiados do Google.
- Feriados (08h–12h) não são detectados automaticamente no status "aberto agora".

## Atualizar o cardápio
`menu-data.js` foi gerado a partir do cardápio oficial. Se os preços mudarem, edite os valores `p` ali.
