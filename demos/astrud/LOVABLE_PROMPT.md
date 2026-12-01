# Prompt para criar o site do Astrud na Lovable

Cole o texto abaixo na Lovable (ou peça ao Claude: "envie o prompt de demos/astrud/LOVABLE_PROMPT.md para a Lovable").

---

PROJETO: ASTRUD RESTAURANTE — EXPERIÊNCIA DIGITAL PREMIUM (Presidente Prudente – SP). Site completo, sofisticado, interativo e funcional, com acabamento de agência internacional. React + TypeScript + Vite + Tailwind + Framer Motion + Lucide, componentes separados, dados em arquivos próprios (src/config/astrud.ts e src/data/menu.ts).

DADOS OFICIAIS (use exatamente; não invente nada além disso):
- Nome: Astrud. Instagram @astrudpp (https://www.instagram.com/astrudpp/), Linktree https://linktr.ee/astrudpp.
- Bio: "Restaurante & Wine Bar" · "Pronto(a) para comer bem!" · "Happy Hour de vinho · Jantar · Finger Food". Assinatura do cardápio: "Vinho • Gastronomia • Boas companhias" e "Bons vinhos, boas companhias, sempre uma boa ideia".
- Endereço: Av. Washington Luiz, 1038, Presidente Prudente – SP, CEP 19015-150.
- Telefone "Fale com a gente": (18) 99616-9070 — usar também como WhatsApp (wa.me/5518996169070), deixando no config um comentário "confirmar se é WhatsApp".
- Horários: NÃO informados — placeholder "Horários a confirmar" no config.
- Identidade visual (logo do Instagram): círculo laranja #F78D1F, monograma "A" estilizado cortado por um traço em verde-escuro, "Astrud" em serifada elegante e "PRONTO PARA COMER BEM". Posts em verde-escuro #15402F / #0B2A1E com tipografia serifada dourada/laranja e filetes finos dourados com losango. Paleta: verde-escuro, laranja, creme #FBF5E6 e dourado #C99A3B. Tipografia: Gilda Display (títulos) + Inter (texto).
- Campanha HAPPY WINE (seção própria, com visual da campanha: losangos arlequim vermelho #E2283E, azul-marinho #16337A, azul-claro #3E9BDB e amarelo #F6C445 sobre creme, molduras douradas): "3 horas de vinho à vontade — Tinto • Branco • Rosé". 1ª etapa 6 fingers frios: Panacota salgada, Bombom de ricota, Bruschetta de tomate seco, Shot de frios, Canapé de guacamole, Aperitivo de salmão e pepino ("Pequenos sabores, grandes momentos"). 2ª etapa 4 fingers quentes: Bruschetta de linguiça, Tortinha de frango, Stick de frango, Quibe recheado com coalhada ("Sabores que aquecem a conversa"). 3ª etapa prato principal — escolha uma opção: Espaguete à Carbonara ou Espaguete ao Sugo. 4ª etapa sobremesa: Creme de chocolate com geleia de frutas vermelhas ("O final perfeito para uma noite especial"). Preços: Mulher R$ 110 (vinho à vontade + fingers), Homem R$ 120 (vinho à vontade + fingers), Sem vinho R$ 79 (fingers + demais bebidas cobradas à parte). Regrinhas de ouro: servido em 4 etapas; fingers servidos uma vez por pessoa, sem repetição; prato principal e sobremesa individuais; vinhos tinto, branco e rosé à vontade durante as 3 horas; produção diária e artesanal, alguns fingers podem variar conforme a disponibilidade dos ingredientes. Faixa: "3 horas • 10 fingers • prato principal • sobremesa • vinho à vontade".
- À LA CARTE (pratos individuais, preços oficiais): Espaguete de salmão e molho branco R$ 67; Espaguete Carbonara R$ 57; Risoto de abóbora e gorgonzola R$ 57; Risoto de salmão R$ 67. Para acompanhar: Taça de vinho avulsa R$ 20. Não há descrições oficiais: use apenas o nome do prato (sem inventar ingredientes).
- ASTRUD CELEBRATION: Receber em casa • Inauguração • Noivado • Aniversário • Casamento • Evento corporativo • Coffee break • Brunch. Texto: "Conheça nossa linha Astrud Celebration: fingers, comidinhas e menus personalizados. Fale com a gente, fazemos o cardápio de acordo com a necessidade de seu evento." Post: "Agenda aberta para eventos de final de ano."
- NOSSO ESPAÇO ("Seu Niver Aqui"): "Faça seu aniversário aqui em nosso salão. Reserve nosso espaço, realizamos eventos para até 40 pessoas. Disponibilizamos comandas para pagamentos individuais."
- TPM — Terça para Mulheres: "Participe do pioneiro projeto TPM, terça para Mulheres, recepcionadas pela chef Simone Alessi, sempre um evento com temas sobre o universo feminino."
- História do restaurante: NÃO informada — use texto provisório claramente marcado "Texto provisório — substituir pela história oficial".

FOTOS: não apresente fotos de banco como se fossem do Astrud. Use fotos gastronômicas de banco somente com a legenda visível "Imagem ilustrativa" e deixe a estrutura pronta para receber as fotos oficiais.

FUNCIONALIDADES:
1. Hero cinematográfico: ASTRUD em destaque, foto grande com parallax suave, frase "Pronto(a) para comer bem!", botões "Conheça nosso cardápio" e "Faça sua reserva", animação de entrada, navegação transparente que fica sólida na rolagem.
2. Navegação: menu fixo, indicador de seção ativa, rolagem suave, menu mobile personalizado, microinterações e hovers refinados, revelação de elementos ao rolar.
3. Cardápio digital interativo (Happy Wine + À la carte + Taça de vinho): categorias com filtro animado, busca, cards, destaque para o Happy Wine, modal com foto ampliada, nome e preço. Montagem de pedido: adicionar, remover, alterar quantidade, resumo e total automático; finalizar pelo WhatsApp com mensagem organizada. No Happy Wine, escolher Mulher/Homem/Sem vinho e o prato principal (Carbonara ou Sugo).
4. Sobre: composição editorial assimétrica com texto provisório marcado.
5. Galeria: grid assimétrico, zoom suave, lightbox com navegação por setas/teclado/gesto, legendas "Imagem ilustrativa" quando não for foto oficial.
6. Reservas: formulário (nome, nº de pessoas, data, horário, telefone, observações) com validação; envia mensagem estruturada ao WhatsApp; deixar claro que a reserva depende de confirmação do restaurante (não simular confirmação). Botão flutuante de WhatsApp com animação discreta.
7. Localização: endereço oficial, mapa do Google Maps, horários (placeholder), telefone, Instagram, botão "Como chegar".
8. SEO: title/description com "restaurante e wine bar em Presidente Prudente", Open Graph, Schema.org Restaurant com os dados oficiais, HTML semântico, lazy loading, dimensões reservadas nas imagens, acessibilidade (foco visível, teclado, aria-labels, prefers-reduced-motion).
9. 100% responsivo (celular, tablet, desktop, monitores grandes), sem rolagem horizontal. Teste todos os botões, filtros, pedido, reserva e links de WhatsApp; zero erros no console.
Evite: cara de template, excesso de elementos, gradientes genéricos, ícones desnecessários, botões exagerados, animações infantis.
