# Isabela Pinheiro – Esteticista

Site estático (HTML, CSS e JS puros) para a esteticista Isabela Pinheiro, em Sousas, Campinas – SP. Usa a mesma base do site da Lê Camilo (v5), com identidade própria: verde-floresta, creme e menta, as cores dos destaques do Instagram dela.

Para editar dados, use `config.js`: WhatsApp, horários, tratamentos, imagens e destaques.

## O que tem
- **Abertura:** mostra a porcentagem real de carregamento.
- **Barra no topo:** diz se está aberto ou fechado agora, pelo horário de Brasília.
- **Topo da página:** foto do olhar em arco, foto redonda da Isabela e selo giratório "+5 anos cuidando de você".
- **Efeitos no computador:**
  - rolagem suave (Lenis), cursor com rótulos e botões magnéticos
  - parallax no topo e títulos que aparecem palavra por palavra
  - faixa de tratamentos que acelera com a rolagem
- **Seções:**
  - **Sobre:** texto da publicação fixada "Prazer, Isabela".
  - **Tratamentos:** estética facial, estética corporal e PEIM, cada um com link para o WhatsApp, e uma faixa "Valores e catálogo".
  - **Como funciona:** 3 passos.
  - **Resultados:** imagens do perfil, que ampliam ao tocar.
  - **Depoimentos:** os 4 destaques do Instagram.
  - **Agendamento em 4 passos:**
    - O calendário segue os horários reais.
    - Domingo fica fechado.
    - Sábado aceita só o período da manhã, porque o atendimento é até 12h.
  - **Onde atendemos:** mapa da região de Sousas.
  - **Horários e Instagram.**
- **Celular:** barra fixa com Agendar, Escolher dia e Instagram.

## Fontes das informações (capturas de 07/12/2026)
- **Instagram @esteticaisabelapinheiro:**
  - nome "Isabela Pinheiro – Esteticista"
  - 116 publicações, 602 seguidores
  - bio: "Estética facial e corporal com técnica e resultado", "+5 anos cuidando de você", "Sousas, Campinas"
  - Linktree
  - destaques: Pós Graduação, Depoimentos, Catálogo, Beauty Fair
- **Publicação fixada:** 25 anos, 5 anos na estética, formada em Estética e Cosmética pela UNIP, protocolos exclusivos e personalizados.
- **Publicação "PEIM – Secagem de Vasinhos, antes X depois".**
- **Perfil comercial do WhatsApp:** (19) 98890-0317, "Responde rapidamente".
  - Seg a sex: 08h–18h
  - Sáb: 08h–12h
  - Dom: fechado
  - A captura foi feita numa segunda-feira e mostra "Aberta agora 08:00–18:00", seguida de terça a domingo. Por isso, a segunda-feira ficou com o mesmo horário.

## O que NÃO foi inventado (pendente com a cliente)
- **Endereço completo:** o site diz "Sousas, Campinas", e o mapa mostra só a região. Quando tiver o endereço:
  1. preencha `endereco` em `config.js`;
  2. troque o `<iframe>` em `#local`.
- **Valores:** não há preços no site. O botão "Pedir o catálogo" abre o WhatsApp.
- **Depoimentos:** não há textos de clientes. O site aponta para o destaque "Depoimentos" do Instagram. Se ela enviar depoimentos com autorização, dá para criar um carrossel.
- **Lista completa de procedimentos:** só aparecem os três citados no perfil. Os demais estão no destaque "Catálogo".
- **Pós-graduação e Beauty Fair:** aparecem só como nomes de destaques, porque não sabemos o curso nem a participação.
- **Linktree:** não foi aberto, porque o site está bloqueado na rede deste ambiente.

## Imagens
- As imagens foram recortadas da captura de tela do perfil, que tem baixa resolução.
- Foram ampliadas com Real-ESRGAN e misturadas com a foto original, para não parecer artificial.
- Arquivos:
  - `olho.webp`: close do olhar, na publicação do perfil
  - `isabela.webp`: retrato da publicação fixada
  - `peim.webp`: arte "PEIM antes X depois"
  - `og.jpg`: imagem de compartilhamento
  - versões `-720.webp` para celular
- **Convém trocar todas pelos arquivos originais em alta resolução.**

## Bibliotecas
- `vendor/lenis.min.js`: Lenis 1.1.13 (licença MIT, © darkroom.engineering).

## Pré-visualização
`preview.html` é gerado a partir de `index.html`, sem as metas de charset e viewport.
