/*
  Cardápio da CB Barão Geraldo — transcrito do PDF oficial
  "Cardápio M A R A V I L H O S O_ CB To Go Barão Geraldo.pdf" (6 páginas).

  Para atualizar preços, nomes ou descrições, edite só este arquivo.
  p  = preço em reais (número)
  al = alergênicos, conforme a legenda do PDF:
       ovo, soja, leite, gluten, amendoim, corantes, noz (noz e avelã)
  bg = cor de fundo da foto (a mesma da página do cardápio de onde ela veio)
*/
window.CB = {
  whatsapp: '5519999745656',
  whatsappTexto: '+55 19 99974-5656',
  instagram: 'https://www.instagram.com/cb.barao/',
  maps: 'https://www.google.com/maps/search/?api=1&query=Coffee%20%26%20Blend%20Bar%C3%A3o%20Geraldo%20Campinas',
  rotas: 'https://www.google.com/maps/dir/?api=1&destination=Coffee%20%26%20Blend%20Bar%C3%A3o%20Geraldo%20Campinas',
  avaliarGoogle: 'https://www.google.com/maps/search/?api=1&query=Coffee%20%26%20Blend%20Bar%C3%A3o%20Geraldo%20Campinas',
  // 0 = domingo … 6 = sábado  [abre, fecha] em horas
  horarios: {0: [9, 12], 1: [8, 18], 2: [8, 18], 3: [8, 18], 4: [8, 18], 5: [8, 18], 6: [8, 12]},
};

const BG = {p1: '#f7fbf8', p2: '#646870', p3: '#f6fdfd', p4: '#fb622c', p6: '#ffdcc6'};

window.ALERGENICOS = {
  ovo: {nome: 'Ovo', cor: '#E8A23A'},
  soja: {nome: 'Soja', cor: '#3FB59A'},
  leite: {nome: 'Leite', cor: '#2FA9E0'},
  gluten: {nome: 'Glúten', cor: '#D9C24A'},
  amendoim: {nome: 'Amendoim', cor: '#B89B72'},
  corantes: {nome: 'Corantes', cor: '#E07AB8'},
  noz: {nome: 'Noz e avelã', cor: '#8E8E8E'},
};

window.CATEGORIAS = [
  {id: 'combos', nome: 'Combos', wa: 'cardapio'},
  {id: 'cafes', nome: 'Cafés', wa: 'cafes'},
  {id: 'quentes', nome: 'Bebidas quentes', wa: 'cafes'},
  {id: 'frias', nome: 'Bebidas frias', wa: 'cardapio'},
  {id: 'sanduiches', nome: 'Sanduíches', wa: 'sanduiches'},
  {id: 'salgados', nome: 'Salgados', wa: 'sanduiches'},
  {id: 'sobremesas', nome: 'Sobremesas', wa: 'doces'},
];

/* Adicionais (página "Bebidas quentes" do PDF) — oferecidos nas bebidas com leite. */
window.ADICIONAIS = [
  {id: 'chantilly', nome: 'Chantilly', p: 4.0, al: ['leite', 'soja']},
  {id: 'avela', nome: 'Creme de avelã', p: 5.0, al: ['noz']},
  {id: 'doce-leite', nome: 'Doce de leite tradicional', p: 5.0, al: ['leite']},
  {id: 'doce-leite-diet', nome: 'Doce de leite diet', p: 5.0, al: ['leite']},
  {id: 'vegetal', nome: 'Troque o leite integral por leite vegetal', p: 4.0, al: []},
];

window.PRODUTOS = [
  /* ── COMBOS (página 1) ── */
  {id: 'cb-classico', cat: 'combos', nome: 'CB Clássico', desc: 'Sanduba Mercadão + Cappuccino Tradicional (240ml) + Cookie.', p: 42.9, img: 'cb-classico', bg: BG.p1, al: ['ovo', 'soja', 'leite', 'gluten', 'noz']},
  {id: 'cafe-da-casa', cat: 'combos', nome: 'Café da Casa', desc: 'Café Coado Frutado (120ml) + Porção de Pão de Queijo (6 unid.) + Bolo do dia.', p: 32.9, img: 'cafe-da-casa', bg: BG.p1, al: ['ovo', 'soja', 'gluten', 'leite']},
  {id: 'urban-blend', cat: 'combos', nome: 'Urban Blend', desc: 'Sanduba Carne Cremosa + Iced Latte (400ml) + Brownie.', p: 47.9, img: 'urban-blend', bg: BG.p1, al: ['ovo', 'soja', 'gluten', 'leite', 'corantes']},
  {id: 'e-coisa-nossa', cat: 'combos', nome: 'É Coisa Nossa', desc: 'Sanduba É Coisa Nossa + Matte (400ml) + Cookie.', p: 49.9, img: 'coisa-nossa', bg: BG.p1, al: ['ovo', 'soja', 'gluten', 'leite', 'corantes']},
  {id: 'nada-basico', cat: 'combos', nome: 'Nada Básico', desc: 'Sanduba A Brasileira + Limonada Tropicana (400ml) + Brownie.', p: 52.9, img: 'nada-basico', bg: BG.p1, al: ['ovo', 'soja', 'gluten', 'leite']},

  /* ── CAFÉS (página 2) ── */
  {id: 'espresso', cat: 'cafes', nome: 'Espresso', desc: 'Café encorpado e intenso, com crema marcante e sabor concentrado.', sizes: [{l: 'Simples', p: 10.9}, {l: 'Dupla', p: 12.9}], img: 'espresso', bg: BG.p2, al: []},
  {id: 'coado', cat: 'cafes', nome: 'Coado', desc: 'Disponível nos grãos Frutado e Moca.', sizes: [{l: 'Frutado · 120ml', p: 11.9}, {l: 'Frutado · 240ml', p: 13.9}, {l: 'Moca · 120ml', p: 14.9}, {l: 'Moca · 240ml', p: 16.9}], img: 'coado', bg: BG.p2, al: []},
  {id: 'macchiato', cat: 'cafes', nome: 'Macchiato', desc: 'Espresso intenso, finalizado com uma delicada camada de crema de leite.', sizes: [{l: '90ml', p: 15.9}], img: 'macchiato', bg: BG.p2, al: ['leite'], add: true},
  {id: 'cappuccino-italiano', cat: 'cafes', nome: 'Cappuccino Italiano', desc: 'Espresso equilibrado com leite vaporizado e espuma cremosa.', sizes: [{l: '240ml', p: 16.9}], img: 'cappuccino-italiano', bg: BG.p2, al: ['leite'], add: true},
  {id: 'latte', cat: 'cafes', nome: 'Latte', desc: 'Espresso com leite vaporizado, bebida cremosa, suave e perfeita para quem prefere um café mais leve.', sizes: [{l: '240ml', p: 17.9}], img: 'latte', bg: BG.p2, al: ['leite'], add: true},
  {id: 'emporio-frutado', cat: 'cafes', grupo: 'Empório CB', nome: 'Café Frutado · pacote 250g', desc: 'Notas de frutas vermelhas, acidez cítrica equilibrada, corpo sedoso e finalização doce.', p: 52.0, img: 'emporio', bg: BG.p2, al: []},
  {id: 'emporio-moca', cat: 'cafes', grupo: 'Empório CB', nome: 'Café Moca · pacote 250g', desc: 'Grão raro com notas de chocolate, corpo marcante, doçura natural e baixa acidez.', p: 64.0, img: 'emporio', bg: BG.p2, al: []},

  /* ── BEBIDAS QUENTES (página 3) ── */
  {id: 'cappuccino', cat: 'quentes', nome: 'Cappuccino', desc: 'Consagrado como o melhor do Brasil. Disponível nas versões Tradicional, Avelã e Light. Cremoso, intenso e inesquecível.', obs: 'Contém açúcar.', sizes: [{l: '120ml', p: 13.9}, {l: '240ml', p: 15.9}], opc: {t: 'Versão', v: ['Tradicional', 'Avelã', 'Light']}, img: 'cappuccino', bg: BG.p3, al: ['leite', 'noz'], add: true},
  {id: 'cappuccino-especial', cat: 'quentes', nome: 'Cappuccino Especial', desc: 'Nosso cappuccino clássico em versões ainda mais irresistíveis, com creme de avelã, doce de leite, frutas do bosque ou cookieccino.', sizes: [{l: '240ml', p: 20.9}], opc: {t: 'Versão', v: ['Creme de avelã', 'Doce de leite', 'Frutas do bosque', 'Cookieccino']}, img: 'cappuccino-especial', bg: BG.p3, al: ['leite', 'noz', 'amendoim', 'soja', 'gluten', 'corantes'], add: true},
  {id: 'chai', cat: 'quentes', nome: 'Chai das Índias', desc: 'Bebida de origem indiana à base de especiarias, aromática, envolvente e naturalmente termogênica.', sizes: [{l: '120ml', p: 16.9}, {l: '240ml', p: 19.9}], img: 'chai', bg: BG.p3, al: ['leite'], add: true},
  {id: 'chocolate-quente', cat: 'quentes', nome: 'Chocolate Quente', desc: 'Cremoso, intenso e reconfortante. O melhor dos mundos em forma de chocolate.', sizes: [{l: '120ml', p: 13.9}, {l: '240ml', p: 16.9}], img: 'chocolate-quente', bg: BG.p3, al: ['leite'], add: true},
  {id: 'chocolate-especial', cat: 'quentes', nome: 'Chocolate Especial', desc: 'Chocolate quente cremoso em versões irresistíveis: creme de avelã, frutas do bosque ou doce de leite.', sizes: [{l: '240ml', p: 21.9}], opc: {t: 'Versão', v: ['Creme de avelã', 'Frutas do bosque', 'Doce de leite']}, img: 'chocolate-especial', bg: BG.p3, al: ['leite', 'noz', 'corantes'], add: true},

  /* ── BEBIDAS FRIAS (página 4) + Outras bebidas (página 3) ── */
  {id: 'iced-cappuccino', cat: 'frias', nome: 'Iced Cappuccino', desc: 'Versão gelada do nosso Cappuccino. Com borda de Doce de Leite.', sizes: [{l: '300ml', p: 22.9}, {l: '400ml', p: 25.9}], img: 'iced-cappuccino', bg: BG.p4, al: ['leite']},
  {id: 'cha-matte', cat: 'frias', nome: 'Chá Matte', desc: 'Clássico, delicioso e refrescante. Consultar sabores disponíveis.', sizes: [{l: '300ml', p: 16.9}, {l: '400ml', p: 19.9}], img: 'matte', bg: BG.p4, al: ['corantes']},
  {id: 'soda-italiana', cat: 'frias', nome: 'Soda Italiana', desc: 'Água com gás e xarope de frutas. Consultar sabores disponíveis.', sizes: [{l: '400ml', p: 17.9}], img: 'soda', bg: BG.p4, al: ['corantes']},
  {id: 'frappes', cat: 'frias', nome: 'Frappés', desc: 'Bebida cremosa à base de leite, gelo e xarope de frutas.', sizes: [{l: '400ml', p: 21.9}], img: 'frappes', bg: BG.p4, al: ['leite', 'corantes']},
  {id: 'ja-e-sensacao', cat: 'frias', grupo: 'Receitas leves · à base de leite vegetal', nome: 'Já é Sensação', desc: 'Chocolate gelado com um toque de frutas do bosque.', sizes: [{l: '400ml', p: 25.9}], img: 'receitas-leves', bg: BG.p4, al: ['corantes']},
  {id: 'chocolate-cafeinado', cat: 'frias', grupo: 'Receitas leves · à base de leite vegetal', nome: 'Chocolate Cafeínado', desc: 'Chocolate gelado com café, intenso e cremoso.', sizes: [{l: '400ml', p: 29.9}], img: 'receitas-leves', bg: BG.p4, al: []},
  {id: 'equilibrio', cat: 'frias', grupo: 'Receitas leves · à base de leite vegetal', nome: 'Equilíbrio é tudo', desc: 'Bebida termogênica à base do nosso chai, rico em especiarias, com frutas do bosque e um toque de gengibre.', sizes: [{l: '400ml', p: 28.9}], img: 'receitas-leves', bg: BG.p4, al: ['leite', 'corantes']},
  {id: 'pink-lemonade', cat: 'frias', grupo: 'Limonadas da casa', nome: 'Pink Lemonade', desc: 'Limão e Morango.', sizes: [{l: '400ml', p: 18.9}], img: 'limonadas', bg: BG.p4, al: ['corantes']},
  {id: 'citrus-lemonade', cat: 'frias', grupo: 'Limonadas da casa', nome: 'Citrus Lemonade', desc: 'Limão e Maçã Verde.', sizes: [{l: '400ml', p: 18.9}], img: 'limonadas', bg: BG.p4, al: ['corantes']},
  {id: 'limonada-tropicana', cat: 'frias', grupo: 'Limonadas da casa', nome: 'Limonada Tropicana', desc: 'Manga com Maracujá ou Frutas Vermelhas.', sizes: [{l: '400ml', p: 22.9}], opc: {t: 'Sabor', v: ['Manga com Maracujá', 'Frutas Vermelhas']}, img: 'tropicana', bg: BG.p4, al: ['corantes']},
  {id: 'iced-latte', cat: 'frias', nome: 'Iced Latte', desc: 'Cremoso e refrescante, com sabor marcante. Escolha entre avelã ou baunilha para deixar cada gole ainda mais irresistível.', sizes: [{l: '400ml', p: 20.9}], opc: {t: 'Sabor', v: ['Avelã', 'Baunilha']}, img: 'iced-latte', bg: BG.p4, al: ['leite', 'corantes']},
  {id: 'agua-sem-gas', cat: 'frias', grupo: 'Outras bebidas', nome: 'Água sem gás', p: 7.0, al: []},
  {id: 'agua-com-gas', cat: 'frias', grupo: 'Outras bebidas', nome: 'Água com gás', p: 8.0, al: []},
  {id: 'refrigerante', cat: 'frias', grupo: 'Outras bebidas', nome: 'Refrigerante lata', p: 9.0, al: []},
  {id: 'suco', cat: 'frias', grupo: 'Outras bebidas', nome: 'Suco', p: 9.0, al: []},

  /* ── SANDUÍCHES (página 5) ── */
  {id: 'mercadao', cat: 'sanduiches', nome: 'Mercadão', desc: 'Baguete de pão de queijo recheada com mortadela defumada, maionese e muçarela maçaricada.', p: 25.9, img: 'mercadao', bg: BG.p4, al: ['ovo', 'soja', 'gluten', 'leite']},
  {id: 'hot-dog-raiz', cat: 'sanduiches', nome: 'Hot Dog Raiz', desc: 'Baguete de pão de queijo recheada com linguiça defumada, molho barbecue e muçarela.', p: 23.9, img: 'hot-dog', bg: BG.p4, al: ['ovo', 'soja', 'leite', 'corantes']},
  {id: 'frango-cb', cat: 'sanduiches', nome: 'Frangô CB', desc: 'Sanduíche no pão de queijo com frango cremoso com barbecue e requeijão, muçarela maçaricada, rúcula e tomate-cereja.', p: 26.9, img: 'frango', bg: BG.p4, al: ['ovo', 'soja', 'leite', 'corantes']},
  {id: 'waffle-classicao', cat: 'sanduiches', grupo: 'Sandubas Waffle', nome: 'Clássicão', desc: 'Peito de peru e muçarela.', p: 23.9, img: 'waffle', bg: BG.p4, al: ['ovo', 'soja', 'gluten', 'leite']},
  {id: 'waffle-carne-cremosa', cat: 'sanduiches', grupo: 'Sandubas Waffle', nome: 'Carne Cremosa', desc: 'Carne bovina desfiada e requeijão cremoso.', p: 24.9, img: 'waffle', bg: BG.p4, al: ['ovo', 'soja', 'gluten', 'leite']},
  {id: 'waffle-e-coisa-nossa', cat: 'sanduiches', grupo: 'Sandubas Waffle', nome: 'É Coisa Nossa', desc: 'Mortadela defumada, molho especial de djonnese e requeijão, rúcula, tomate-cereja e muçarela maçaricada.', p: 29.9, img: 'waffle', bg: BG.p4, al: ['ovo', 'soja', 'gluten', 'leite']},
  {id: 'croissant-carne-quase-louca', cat: 'sanduiches', grupo: 'Sandubas Croissant', nome: 'Carne Quase Louca', desc: 'Carne bovina desfiada, djonnese, tomate-cereja e muçarela maçaricada.', p: 27.9, img: 'croissant-sanduba', bg: BG.p4, al: ['ovo', 'soja', 'gluten', 'leite']},
  {id: 'croissant-a-brasileira', cat: 'sanduiches', grupo: 'Sandubas Croissant', nome: 'A Brasileira', desc: 'Frango desfiado, maionese grill, rúcula, tomate-cereja, muçarela maçaricada.', p: 28.9, img: 'croissant-sanduba', bg: BG.p4, al: ['ovo', 'soja', 'gluten', 'leite']},
  {id: 'padoca-toast', cat: 'sanduiches', grupo: 'Sandubas Padoca', nome: 'Toast Amanteigado', desc: 'Pão artesano com manteiga.', p: 15.9, img: 'padoca', bg: BG.p4, al: ['soja', 'gluten', 'leite']},
  {id: 'padoca-queijo-quente', cat: 'sanduiches', grupo: 'Sandubas Padoca', nome: 'Queijo Quente', desc: 'Requeijão e muçarela.', p: 20.9, img: 'padoca', bg: BG.p4, al: ['soja', 'gluten', 'leite']},
  {id: 'padoca-misto', cat: 'sanduiches', grupo: 'Sandubas Padoca', nome: 'Misto CB', desc: 'Peito de peru e muçarela.', p: 20.9, img: 'padoca', bg: BG.p4, al: ['soja', 'gluten', 'leite']},

  /* ── SALGADOS · "Para agora" (página 5) ── */
  {id: 'pao-de-queijo', cat: 'salgados', nome: 'Pão de Queijo', sizes: [{l: 'Porção 6 unid.', p: 14.9}, {l: 'Grande 1 unid.', p: 13.9}], al: ['ovo', 'soja', 'gluten', 'leite']},
  {id: 'coxinhas', cat: 'salgados', nome: 'Coxinhas', sizes: [{l: 'Porção 6 unid.', p: 16.9}, {l: 'Grande 1 unid.', p: 11.9}], img: 'coxinhas', bg: BG.p4, al: ['ovo', 'soja', 'gluten', 'leite']},
  {id: 'salgados', cat: 'salgados', nome: 'Salgados', desc: 'Folhados e empadas.', p: 14.9, al: ['ovo', 'soja', 'gluten', 'leite']},
  {id: 'croissant', cat: 'salgados', nome: 'Croissant', desc: 'Croissant tradicional.', p: 15.9, al: ['ovo', 'soja', 'gluten', 'leite']},
  {id: 'quiches-tortas', cat: 'salgados', nome: 'Quiches e Tortas', desc: 'Consulte os sabores disponíveis.', p: 15.9, al: ['ovo', 'soja', 'gluten', 'leite']},

  /* ── SOBREMESAS (página 6) ── */
  {id: 'donuts', cat: 'sobremesas', nome: 'Donuts', desc: 'Disponíveis nos sabores frutas vermelhas e avelã. Donuts macios, com cobertura cremosa e sabor bem marcado.', p: 15.9, opc: {t: 'Sabor', v: ['Frutas vermelhas', 'Avelã']}, img: 'donuts', bg: BG.p6, al: ['ovo', 'leite', 'gluten', 'noz', 'corantes']},
  {id: 'cookies', cat: 'sobremesas', nome: 'Cookies', desc: 'Disponível nos sabores de chocolate e baunilha com gotas de chocolate. Cookies macios por dentro, com textura envolvente e sabor intenso.', p: 13.9, opc: {t: 'Sabor', v: ['Chocolate', 'Baunilha com gotas de chocolate']}, img: 'cookies', bg: BG.p6, al: ['ovo', 'soja', 'leite', 'gluten', 'noz']},
  {id: 'brownie', cat: 'sobremesas', nome: 'Brownie', desc: 'Brownie de chocolate intenso, macio por dentro e com casquinha por fora, perfeito para acompanhar o café ou finalizar a pausa do dia.', p: 17.9, img: 'brownie', bg: BG.p6, al: ['ovo', 'soja', 'leite', 'gluten']},
  {id: 'banoffee', cat: 'sobremesas', grupo: 'Tortas', nome: 'Banoffee', desc: 'Torta com base de biscoito, recheada com doce de leite e banana, coberta com chantilly e canela polvilhada.', p: 24.9, img: 'banoffee', bg: BG.p6, al: ['ovo', 'gluten', 'leite']},
  {id: 'cheesecake', cat: 'sobremesas', grupo: 'Tortas', nome: 'Cheesecake', desc: 'Sabores: Avelã & Castanhas, Doce de Leite com Limão, Frutas Vermelhas ou Manga & Maracujá.', obs: 'Todos os sabores contêm ovo, soja, glúten e leite. Avelã & Castanhas contém também noz e avelã; Frutas Vermelhas contém também corantes.', p: 22.9, opc: {t: 'Sabor', v: ['Avelã & Castanhas', 'Doce de Leite com Limão', 'Frutas Vermelhas', 'Manga & Maracujá']}, al: ['ovo', 'soja', 'gluten', 'leite', 'noz', 'corantes']},
  {id: 'bolo-chocolatudo', cat: 'sobremesas', nome: 'Bolo Chocolatudo', desc: 'Cacau 60% com mousse de chocolate.', p: 25.9, img: 'chocolatudo', bg: BG.p6, al: ['ovo', 'soja', 'gluten', 'leite']},
  {id: 'bolo-do-dia', cat: 'sobremesas', nome: 'Bolo do Dia', desc: 'Consulte os sabores disponíveis.', p: 14.9, img: 'bolo-do-dia', bg: BG.p6, al: ['ovo', 'soja', 'gluten', 'leite']},
];

/* Avaliações 5 estrelas copiadas do Google Maps (perfil "Coffee & Blend | Barão Geraldo").
   Texto original, sem edição. Consultado em 18/12/2026. */
window.AVALIACOES = [
  {nome: 'Marcelly Cristiny', quando: 'há 2 meses', texto: 'Melhor pao de queijo que ja comi na vida meu deus, o recheio de frango esplêndido, amei demais e acompanhado do capuccino ficou perfeito. O atendimento tambem foi maravilhoso me sentir muito bem recebida, eu agradeço.'},
  {nome: 'Fernanda Oyata', quando: 'há 1 mês', texto: 'Ótimo atendimento em especial da Denise e o capuccino perfeito! Super indicado!'},
  {nome: 'Hana Watanabe', quando: 'há 1 mês', texto: 'Muito gostosa a comida! O bolo de frutas vermelhas tinha a massa mais gostosa que já comi em muito tempo, ainda mais com a geleia de maracujá e manga. E as atendentes muito simpáticas e educadas.'},
];

/* Cor da borda de cada foto (calculada a partir da própria imagem) para o fundo combinar sem emenda */
const BGIMG = {"banoffee": "#ebe6de", "bolo-do-dia": "#ebe6de", "brownie": "#ebe4dc", "cafe-da-casa": "#ebe6de", "cappuccino-especial": "#ebe6de", "cappuccino-italiano": "#62666b", "cappuccino": "#ebe6de", "cb-classico": "#ebe6de", "chai": "#ebe6de", "chocolate-especial": "#ebe6de", "chocolate-quente": "#ebe6de", "chocolatudo": "#ebe6dd", "coado": "#62666b", "coisa-nossa": "#ebe6de", "cookies": "#ebe6de", "coxinhas": "#ebe6de", "croissant-sanduba": "#ebe6de", "donuts": "#ebe6de", "emporio": "#626667", "espresso": "#62666b", "frango": "#ebe6de", "frappes": "#ebe6de", "hot-dog": "#ebe6de", "iced-cappuccino": "#eee6de", "iced-latte": "#ebe6de", "latte": "#62666b", "limonadas": "#f96b39", "macchiato": "#62666b", "matte": "#ebe6de", "mercadao": "#eee6de", "nada-basico": "#ebe6de", "padoca": "#ede6de", "receitas-leves": "#ebe6de", "soda": "#ebe6dd", "tropicana": "#ebe6de", "urban-blend": "#ebe6de", "waffle": "#eae4dc"};
PRODUTOS.forEach(p => { if (p.img && BGIMG[p.img]) p.bg = BGIMG[p.img]; });
