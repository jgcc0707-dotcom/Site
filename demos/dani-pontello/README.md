# Dani Pontello – Micropigmentação

Site estático (HTML, CSS e JS puros) para a Dani Pontello, micropigmentadora em Marília – SP.

**Versão 3:** inspirada no "After" do vídeo de referência — fundo preto, marfim e dourado, títulos finos com itálico, granulação de filme e animações presas à rolagem (GSAP ScrollTrigger + Lenis). Nada do site de referência foi copiado: textos, fotos e marca são da Dani.
- **Fontes:** Cormorant Garamond nos títulos e Manrope no texto.
- **Cores:** preto quente `#0a0908`, marfim `#f2ece3` e dourado `#c9a96e` (o mesmo tom das letras da fachada).

Para editar dados, use `config.js`: telefones, números, procedimentos (com foto e marcação real/ilustrativa) e dias de atendimento.

## O que tem
- **Abertura:** lenta de propósito (cerca de 3,6 s), com a sobrancelha dourada sendo desenhada e a porcentagem do carregamento real.
- **Entrada (presa à rolagem):** começa na fachada real; ao rolar, a câmera se aproxima da porta e passa para a sala de micropigmentação, trocando "Quando o resultado começa na escolha da profissional" por "Um ambiente pensado para você".
- **01 · A profissional:** foto real da Dani que acende como um holofote ao rolar (e acompanha o mouse). Top 5 no Mundial da Holanda (2022), premiação Argentina, certificado Sviato Academy.
- **02 · Procedimentos:** no computador a seção fica presa e a rolagem passa de procedimento em procedimento; no celular é por toque. Cada foto diz se é "Foto real" ou "Ilustrativa".
- **03 · O espaço:** corredor horizontal com fachada, recepção, sala de micropigmentação, estúdio e mapa escuro com "Traçar rota".
- **Números:** 50,9 mil, 1.717, 100% (47 avaliações) e Top 5.
- **04 · Resultados:** antes e depois arrastável (mouse, dedo e teclado) de sobrancelhas e de remoção de tatuagem após 7 sessões.
- **05 · Dúvidas** e **06 · Agendamento em 4 passos** (procedimento, dia, período e nome) que envia a mensagem pronta para o WhatsApp da Renata.
- Com "reduzir movimento" ligado no aparelho, nada fica preso nem animado.

## Fontes das informações
- **Instagram @danipontello_pmu, Facebook e WhatsApp "Renata Assistente."** (capturas de 07/12/2026): números, bio, endereço, telefones e "segunda a sábado somente com hora marcada".
- **Marília Notícia, 27/06/2023 — "Em novo espaço, Dani Pontello oferece remoção a laser de micropigmentação e tatuagens":**
  - novo endereço na Av. Pedro de Toledo, 358
  - "mais de dez anos de experiência"
  - certificado internacional da Sviato Academy
  - "posição entre as cinco melhores no Campeonato Mundial de Micropigmentação realizado na Holanda" em 2022
  - remoção a laser de micropigmentação e tatuagem

## Fotos
**Reais, da matéria do Marília Notícia (2023):** fachada, recepção, sala de micropigmentação, a Dani no estúdio e os antes e depois.
- Créditos: Samantha Ciuffa/Marília Notícia e Iago/Divulgação; resultados: Divulgação.
- As fotos menores foram ampliadas com Real-ESRGAN e misturadas com redimensionamento comum para não ficarem com textura artificial.
- **Antes de publicar:** confirmar com a Dani se pode usar essas fotos (ou pedir os arquivos originais a ela). As fotos da equipe de 2023 não foram usadas, porque não se sabe se a equipe ainda é a mesma.

**Ilustrativas (Unsplash), marcadas no site:** olhos (Taylor Heery), lábios (freestocks), micro capilar e remoção a laser (Sum Sum), aréolas (Look Studio).

## O que NÃO foi inventado (pendente com a cliente)
- **Horário:** só "segunda a sábado, somente com hora marcada". O site não mostra horas.
- **Valores:** sem preços; tudo pelo WhatsApp.
- **Depoimentos escritos:** não há. O site usa o índice público de 100% (47 avaliações).
- **Premiação Argentina:** sem ano nem evento nas fontes.
- **Segundo telefone (14) 99775-8283:** só como ligação.
- **Logo:** versão tipográfica; trocar pelo vetor original.

## Créditos técnicos
- GSAP 3.12.5 e ScrollTrigger (licença padrão gratuita da GreenSock) e Lenis 1.1.13 (MIT), em `vendor/`.
- Fontes Cormorant Garamond e Manrope (Google Fonts, OFL).


## Abertura com drone (v3.1)

- A abertura simula um drone filmando: a câmera desce pela fachada real, a porta de vidro abre para dentro e a câmera entra na sala (`#cam`, `#scene`, `.leaf-l/.leaf-r` em app.js/styles.css). Tem HUD com REC e timecode.
- Os títulos agora usam Playfair Display 500, e os textos ficaram mais claros e mais grossos para ganhar legibilidade.
- `img/e-fachada-rua-2k.webp` é a versão de 2400px da fachada, usada no zoom do desktop.
- Com `prefers-reduced-motion`, a cena fica parada e mostra o conteúdo direto.

## Tour pelos ambientes (v3.2)

- Quando o drone passa pela porta, a rolagem continua presa na tela e a câmera percorre a clínica por dentro: Recepção → Estúdio da Dani → Sala de micropigmentação → Sala de estética → Sala de cílios → Equipe.
- Na passagem de uma sala para a outra, a câmera avança em direção à próxima sala com zoom e desfoque. O visor mostra o nome do ambiente e um mapa lateral marca o percurso (no celular vira uma barra de progresso, como nos stories).
- Os textos das salas saíram da matéria do Marília Notícia (jun/2023): esteticista Jéssica Alvares (estética facial e corporal, limpeza de pele, massagem, rejuvenescimento, clareamento, depilação), lash designer Karine Freire (lash lifting), assistente Renata Moura e cursos para iniciantes com certificado.
- Fotos novas: `img/t-estetica`, `img/t-cilios` e `img/t-equipe`, da mesma matéria, ampliadas com Real-ESRGAN. As salas de estética e de cílios também entraram na galeria “O espaço”.
- **Confirmar com a Dani:** se a equipe de 2023 continua a mesma e se pode usar o nome e a foto da Jéssica e da Karine.
