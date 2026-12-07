# Dani Pontello – Micropigmentação

Site estático (HTML, CSS e JS puros) para a Dani Pontello, micropigmentadora em Marília – SP.

A identidade é nova e não repete a dos outros demos:
- **Cores:** mármore claro, dourado do logo, nude das artes do Instagram e preto quente.
- **Fontes:** Bodoni Moda nos títulos (didone, como o logo dourado dela) e Jost nos textos.

Para editar dados, use `config.js`: telefones, números das redes, procedimentos, dias de atendimento, perguntas e destaques.

## O que tem
- **Abertura:** uma sobrancelha desenhada em dourado e a porcentagem real de carregamento.
- **Barra no topo:** diz se hoje tem atendimento com hora marcada ou se é domingo (fechado), pelo horário de Brasília. Não mostra horas porque elas não foram informadas.
- **Topo da página:**
  - a frase da publicação fixada: "Quando o resultado começa na escolha da profissional."
  - foto real dela com os troféus
  - selo giratório "Premiação Holanda · Argentina · Campeã PMU"
  - números reais: 50,9 mil seguidores, 100% recomendam (47 avaliações), 1.717 publicações, perfil verificado
- **A Dani:** retrato em círculo, as premiações com as bandeiras da Holanda e da Argentina, e "Campeã PMU experiente".
- **Procedimentos com mapa do rosto interativo:**
  - Ao escolher sobrancelhas, olhos, lábios ou micro capilar, a área acende no desenho.
  - "Reconstrução de aréolas" troca o desenho por um esquema próprio.
  - "Remoção a laser" mostra linhas de varredura sobre as áreas.
  - Cada procedimento tem um botão "Consultar valores", que abre o WhatsApp com uma mensagem pronta.
- **Quem já passou por aqui:** 100% de recomendação no Facebook (47 avaliações) e os destaques do Instagram (treinos, Feedback, Areolas, Remoção).
- **Dúvidas:**
  - As perguntas que ela mesma publicou ("A nanocapilar fica artificial?", "A nanocapilar é cara?") levam ao Instagram, onde estão as respostas.
  - O acordeão só tem respostas com fatos conhecidos: agendamento, WhatsApp da Renata, valores pelo WhatsApp, remoção e endereço.
- **O espaço:**
  - a frase do post fixado: "Um ambiente pensado para oferecer conforto, acolhimento e segurança"
  - foto do Facebook
  - mapa do Google sem chave de API e botão "Traçar rota"
- **Agendamento em 4 passos:** procedimento, dia (segunda a sábado; domingo fechado), período e nome. Envia para o WhatsApp verificado da Renata, assistente.
- **Efeitos no computador:** rolagem suave (Lenis), cursor com rótulos, botões magnéticos, parallax, títulos palavra por palavra e faixa que acelera com a rolagem.
- **Celular:** barra fixa com Procedimentos, Endereço e Agendar.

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
Todas são da própria Dani, recortadas das capturas: troféus e atendimento do Instagram; retrato e estúdio do Facebook. Nenhuma é de banco de imagens.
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
