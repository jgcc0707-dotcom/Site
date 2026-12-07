# Lê Camilo – Design e Micropigmentação

Site estático (HTML, CSS e JS puros). Para editar dados, use `config.js`: contatos, endereço, horários, serviços, preços, galeria e espaço.

Versão v5, feita a partir do site publicado em le-camilo-clinic-compass.lovable.app.

## O que tem na v5
- **Abertura:** mostra a porcentagem real de carregamento das fotos e fontes. Na segunda visita da mesma sessão, ela é pulada.
- **Barra superior:** mostra se o espaço está aberto ou fechado agora, pelo horário de Brasília e pelos horários de `config.js`.
- **Rolagem suave:** feita com a biblioteca Lenis, só em computador. Fica desligada no celular e para quem prefere menos movimento.
- **Efeitos com o mouse:** cursor próprio com rótulos ("Ampliar", "Agendar"), botões magnéticos e profundidade nas camadas do topo.
- **Efeitos de rolagem:** faixa de serviços que acelera com a rolagem e títulos que aparecem palavra por palavra.
- **Galeria "Trabalhos":** fixa na tela e rola na horizontal no computador. No celular, é um carrossel de arrastar. Tem contador e barra de progresso.
- **Agendamento em 4 passos:** serviço, dia, período e confirmação.
  - O calendário segue os horários reais:
    - domingo: fechado
    - segunda: "horário a confirmar"
    - dias passados: bloqueados
  - No fim, abre o WhatsApp com a mensagem pronta.
- **Barra de ações no celular:** Agendar, Escolher dia e Como chegar.
- **Imagens responsivas:** versões de 720 px (`*-720.webp`) para celular.
- **Acessibilidade:** navegação por teclado e foco visível, e os efeitos respeitam `prefers-reduced-motion`.

## Google Maps (não alterar)
O `<iframe>` do mapa e o link "Abrir no Google Maps" estão em `index.html`, na seção `#localizacao`. Foram copiados sem nenhuma mudança do site do Lovable: mesmo `src`, `title`, `loading`, `referrerpolicy` e `allowfullscreen`.

## Fontes das informações
- Briefing do cliente: textos, serviços e WhatsApp.
- Arte de serviços: preços. Os 8 valores estão iguais aos da arte.
- Perfil do Instagram @lecamilomicro (captura de 07/12/2026): 960 publicações, 1.600 seguidores e a frase “Prazer, eu sou a Alessandra…”.
- Perfil comercial do WhatsApp: horários, Pix e estacionamento na rua.
- Google (capturas de 07/12/2026): nota 5,0, 66 avaliações e 5 comentários copiados sem edição.
- Site do Lovable: endereço (R. Barão do Rio Branco, 481, fundos · Centro, Presidente Prudente – SP, 19010-000), mapa, fotos do espaço e legendas da galeria.

## Imagens
Todas as imagens são fotos reais do perfil @lecamilomicro. Não há imagem ilustrativa.
- `img/hero.webp`: recorte de `res2.webp` para o arco do topo, ampliado com Real-ESRGAN.
- `cliente-*.webp`, `espaco-alessandra.webp`, `sobrancelha-resultado.webp`: fotos do site do Lovable, ampliadas com Real-ESRGAN e misturadas com a foto original para manter a textura natural da pele.
  - `cliente-resultado.webp` teve o topo recortado para tirar o texto do story.
- `og.jpg`: recorte de `sobrancelha-resultado.webp`, usado na prévia de compartilhamento.
- Convém trocar todas pelos arquivos originais em alta resolução.

## Pendências com a cliente
- Horário de segunda-feira: o briefing diz "não informado". A captura do WhatsApp feita numa segunda (07/12/2026) mostra "Aberta agora 09:00–18:00". Se confirmar, troque `1: 'nao-informado'` por `1: ['09:00', '18:00']` em `config.js`.
- Link do Facebook: preencha `facebookUrl` em `config.js` para virar link.
- Fotos originais em alta resolução.
- Logotipo em vetor: o do site é uma recriação tipográfica.

## Bibliotecas
- `vendor/lenis.min.js`: Lenis 1.1.13 (licença MIT, © darkroom.engineering), incluída localmente.

## Pré-visualização
`preview.html` é gerado a partir de `index.html`, sem as metas de charset e viewport.
