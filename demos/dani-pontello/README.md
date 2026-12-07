# Dani Pontello – Micropigmentação

Site estático (HTML, CSS e JS puros) para a Dani Pontello, micropigmentadora em Marília – SP.

**Versão 2:** segue o modelo de referência enviado pela cliente. Tem painéis arredondados azul-marinho e claros, cards de vidro fosco, botões em pílula creme com seta e uma barra de números no fim da seção "A profissional".
- **Fontes:** Playfair Display nos títulos e Manrope no texto. Foram escolhidas por serem mais fortes e legíveis que as da versão 1. Os textos também ficaram maiores e com mais contraste.
- **Cores:** azul-marinho profundo, creme e dourado claro.

Para editar dados, use `config.js`: telefones, números das redes, procedimentos (com foto), dias de atendimento, perguntas e destaques.

## O que tem
- **01 · Topo:**
  - foto grande (ilustrativa) e a frase da publicação fixada "Quando o resultado começa na escolha da profissional"
  - círculo de vidro com o retrato real da Dani
  - card "Conheça o espaço" com a foto do estúdio
  - status do dia, sem horas inventadas
- **02 · Procedimentos:** carrossel com setas e arraste, com 6 cards de foto (todas marcadas "Ilustrativa"). Cada card tem descrição curta e "Consultar valores", que abre o WhatsApp com a mensagem pronta.
- **03 · A profissional:**
  - premiações Holanda e Argentina e ambiente acolhedor
  - foto real com os troféus e destaque "A própria Dani em atendimento"
  - barra de números: 50,9 mil seguidores, 100% recomendam (47 avaliações), 1.717 publicações e o card "Agende sua visita"
- **04 · Dúvidas:** perguntas que a Dani publicou no Instagram, destaques do Instagram e acordeão só com fatos conhecidos, incluindo um aviso de que as fotos dos cards são ilustrativas.
- **05 · O espaço:** frase da publicação, endereço, atendimento, telefones, mapa sem chave de API e botão "Traçar rota".
- **06 · Agendamento em 4 passos:** procedimento (com miniatura), dia (segunda a sábado), período e nome. Envia para o WhatsApp da Renata.
- **Celular:** barra fixa em pílula com Procedimentos, Endereço e Agendar.

## Fontes das informações (capturas de 07/12/2026)
- **Instagram @danipontello_pmu (verificado):**
  - 1.717 publicações, 50,9 mil seguidores
  - bio: "Premiação Holanda / Argentina", "Campeã PMU experiente", "Sobrancelhas/Olhos/Lábios/Remoção a laser/Micro Capilar e Reconstrução de Areolas"
  - Linktree: linktr.ee/danipontellopmu
  - destaques: treinos, Feedback, Areolas, Remoção
  - publicações fixadas: "Quando o resultado começa na escolha da profissional", "Garanta seu atendimento exclusivo: (14) 99800-8020" e "Nosso espaço está localizado na Av. Pedro de Toledo, 358…"
- **Facebook "Dani Pontello – Micropigmentação e Remoção Marília 014 998008020/997758283":**
  - 10 mil seguidores
  - recomendado por 100% (47 avaliações)
  - Av. Pedro de Toledo, 358
- **WhatsApp "Renata Assistente." (verificado):**
  - (14) 99800-8020, "Responde rapidamente"
  - segunda a sábado somente com hora marcada, domingo fechada

## Fotos
**Ilustrativas (Unsplash, licença gratuita), marcadas no site:**
- Topo: Omid Armin.
- Sobrancelhas, micro capilar e remoção a laser: Sum Sum.
- Olhos: Taylor Heery.
- Lábios: freestocks.
- Aréolas: Look Studio.

Elas NÃO são trabalhos da Dani. O ideal é trocar por fotos reais de antes e depois dela, com autorização das clientes.

**Reais da Dani**, recortadas das capturas: troféus e atendimento do Instagram; retrato e estúdio do Facebook.
- Como vieram de capturas de tela, foram ampliadas com Real-ESRGAN, misturadas com redimensionamento comum para não ficarem com textura artificial, e salvas em WebP (`img/`, com versões de 720px).
- **Recomendação:** trocar pelos arquivos originais em alta assim que a cliente enviar.

## O que NÃO foi inventado (pendente com a cliente)
- **Horário de atendimento:** só se sabe "segunda a sábado, somente com hora marcada". O site não mostra horas.
- **Valores:** não há preços. Todos os botões pedem valores pelo WhatsApp.
- **Depoimentos escritos:** não há textos de clientes. O site usa o índice público de 100% (47 avaliações) e aponta para o destaque "Feedback".
- **Detalhes das premiações:** ano, evento e categoria não aparecem nas capturas. O site diz apenas "Premiação Holanda", "Premiação Argentina" e "Campeã PMU experiente".
- **Endereço da página do Facebook:** `facebook: null` em `config.js`. Quando tiver o link, dá para acrescentá-lo no rodapé.
- **Segundo telefone (14) 99775-8283:** aparece só como ligação, porque não se sabe se tem WhatsApp.
- **Logo:** é uma versão tipográfica (o "Dani" em itálico dourado com "Pontello · Micropigmentação"). Trocar pelo arquivo vetorial original.
- **Linktree:** o domínio é bloqueado no ambiente de testes, então o conteúdo não foi conferido.

## Créditos
- Lenis 1.1.13 (MIT), em `vendor/`.
- Fontes Bodoni Moda e Jost (Google Fonts, OFL).
