/* Cardápio da Pizzaria Calabria Gourmet
   Transcrito do panfleto oficial (frente, verso e promoção).
   Para mudar um preço, altere só o número. Ordem dos preços: [Broto, Média, Família].
   "f" = foto ilustrativa (arquivo em img/). Sem "f", o item aparece sem foto. */

const CONFIG = {
  nome: 'Pizzaria Calabria Gourmet',
  whatsapp: '5518996886277',
  whatsappTexto: '(18) 99688-6277',
  fixo: '(18) 3916-7907',
  instagram: 'pizzariacalabriagourmet',
  endereco: 'Av. Coronel Marcondes, 117 – Vila Maristela, Presidente Prudente – SP, 19020-120',
  mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Calabria%20Pizzaria%20Delivery%2C%20Av.%20Coronel%20Marcondes%2C%20117%2C%20Presidente%20Prudente',
  /* Horário: o perfil diz até 23h30 e as artes dizem até 23h.
     Enquanto a pizzaria não confirmar, "fecha" fica vazio e o site mostra só a abertura. */
  horario: { dias: 'Terça a domingo', abre: '18h', fecha: '', folga: 'Segunda-feira' },
  /* Taxa de entrega: deixe null para mostrar "a confirmar pela pizzaria". Ex.: 5 = R$ 5,00 */
  taxaEntrega: null,
  /* Formas de pagamento: só as confirmadas (bandeiras do panfleto).
     Para ativar dinheiro com troco depois de confirmar: { id:'dinheiro', nome:'Dinheiro', troco:true } */
  pagamentos: [
    { id: 'cartao', nome: 'Cartão (Visa, Mastercard, Elo, Hipercard)' },
    { id: 'combinar', nome: 'Combinar pelo WhatsApp' }
  ],
  /* Promoção do panfleto: terça a quinta (2 = terça … 4 = quinta) */
  promo: { dias: [2, 3, 4], preco: 48, sabores: [4, 12, 29, 37, 38] },
  google: { nota: '4,7', total: 60 }
};

const TAM = ['Broto', 'Média', 'Família'];

const SALGADAS = [
  [1, 'Alcaparras ao creme', 'Mussarela, alcaparras, bacon, calabresa moída, creme de leite, orégano e azeitona', [42, 50, 58], 'p00'],
  [2, 'Pimenta calabresa ao creme', 'Mussarela, calabresa moída, cebola roxa, pimenta calabresa, creme de leite, orégano e azeitona', [42, 50, 58], 'p15'],
  [3, 'Calabresa ao creme', 'Mussarela, calabresa moída, milho, creme de leite, orégano e azeitona', [40, 48, 56], 'p15'],
  [4, 'Alho e óleo', 'Mussarela, alho frito, molho de alho, pasta de alho, orégano e azeitona', [36, 44, 52], 'p04'],
  [5, 'Aliche', 'Mussarela, aliche, cebola, orégano e azeitona', [42, 50, 58], 'p12'],
  [6, 'Americana', 'Mussarela, presunto, bacon, ovo, orégano e azeitona', [40, 48, 56], 'p19'],
  [7, 'Atum', 'Mussarela, atum, cebola, orégano e azeitona', [40, 48, 56], 'p12'],
  [8, 'Atum com requeijão', 'Mussarela, atum, cebola, requeijão, orégano e azeitona', [40, 48, 56], 'p12'],
  [9, 'Atum cremosa', 'Mussarela, atum, ervilha, requeijão, tomate, orégano e azeitona', [42, 50, 58], 'p09'],
  [10, 'Bacon', 'Mussarela, bacon, cebola, tomate, orégano e azeitona', [40, 48, 56], 'p07'],
  [11, 'Baiana', 'Mussarela, calabresa moída, cebola, ovo, pimenta biquinho, pimenta calabresa, orégano e azeitona', [40, 48, 56], 'p15'],
  [12, 'Bauru', 'Mussarela, presunto, tomate, orégano e azeitona', [38, 46, 54], 'p17'],
  [13, 'Brasileira', 'Mussarela, palmito, milho, ervilha, requeijão, tomate, orégano e azeitona', [40, 48, 56], 'p09'],
  [14, 'Brócolis', 'Mussarela, brócolis, bacon, alho frito, orégano e azeitona', [40, 48, 56], 'p05'],
  [15, 'Brócolis especial', 'Mussarela, brócolis, bacon, milho, palmito, alho frito, requeijão, orégano e azeitona', [44, 52, 60], 'p05'],
  [16, 'Caipira', 'Mussarela, frango, milho, ervilha, requeijão, orégano e azeitona', [40, 48, 56], 'p06'],
  [17, 'Calabresa', 'Mussarela, calabresa, cebola, orégano e azeitona', [40, 48, 56], 'p03'],
  [18, 'Calabresa com tomate seco', 'Mussarela, calabresa, cebola, tomate seco, orégano e azeitona', [42, 50, 58], 'p18'],
  [19, 'Calabria', 'Mussarela, calabresa, cebola roxa, palmito, requeijão, orégano e azeitona', [42, 50, 58], 'p02'],
  [20, 'Calabria especial', 'Mussarela, calabresa, cebola roxa, frango, milho, provolone, requeijão, orégano e azeitona', [46, 54, 64], 'p23'],
  [21, 'Carne seca', 'Mussarela, carne seca, cebola, tomate, orégano e azeitona', [44, 52, 60], 'p07'],
  [22, 'Carne seca nordestina', 'Mussarela, carne seca, cebola, milho, palmito, requeijão, orégano e azeitona', [46, 54, 64], 'p07'],
  [23, 'Catufrango', 'Mussarela, frango, requeijão, orégano e azeitona', [40, 48, 56], 'p06'],
  [24, 'Civeta', 'Mussarela, parmesão, alho frito, bacon, calabresa, orégano e azeitona', [42, 50, 58], 'p21'],
  [25, 'Du Cheff', 'Mussarela, calabresa moída, bacon, presunto, palmito, requeijão, cebola roxa, orégano e azeitona', [46, 54, 64], 'p19'],
  [26, 'Du Cheff frango', 'Mussarela, frango, bacon, presunto, palmito, requeijão, cebola roxa, orégano e azeitona', [46, 54, 64], 'p06'],
  [27, 'Escarola com aliche', 'Mussarela, escarola, aliche, orégano e azeitona', [42, 50, 58], 'p14'],
  [28, 'Escarola com bacon', 'Mussarela, escarola, bacon, orégano e azeitona', [42, 50, 58], 'p14'],
  [29, 'Frango com milho', 'Mussarela, frango, milho, orégano e azeitona', [38, 46, 54], 'p06'],
  [30, 'Fricassê de frango', 'Mussarela, frango, creme de leite, milho, batata palha, orégano e azeitona', [46, 54, 64], 'p06'],
  [31, 'Italiana', 'Mussarela, bacon, calabresa, cebola, tomate, orégano e azeitona', [44, 52, 60], 'p18'],
  [32, 'Jardineira', 'Mussarela, frango, milho, palmito, tomate, orégano e azeitona', [42, 50, 58], 'p22'],
  [33, 'Lombo', 'Mussarela, lombo, cebola, orégano e azeitona', [42, 50, 58], 'p13'],
  [34, 'Lombo canadense', 'Mussarela, bacon, champignon, lombo, requeijão, orégano e azeitona', [46, 54, 64], 'p13'],
  [35, 'Madonna', 'Mussarela, parmesão, frango, calabresa, bacon, palmito, milho, tomate, orégano e azeitona', [46, 54, 64], 'p19'],
  [36, 'Marguerita', 'Mussarela, tomate, manjericão, orégano e azeitona', [38, 46, 54], 'p16'],
  [37, 'Mussarela', 'Mussarela, tomate, orégano e azeitona', [36, 44, 52], 'p00'],
  [38, 'Mussarela com milho', 'Mussarela, milho, tomate, orégano e azeitona', [38, 46, 54], 'p04'],
  [39, 'Napolitana', 'Mussarela, provolone, tomate, orégano e azeitona', [40, 48, 56], 'p17'],
  [40, 'Palmito', 'Mussarela, palmito, tomate, orégano e azeitona', [42, 50, 58], 'p09'],
  [41, 'Palmito à rose', 'Mussarela, palmito, tomate, molho rosé, orégano e azeitona', [44, 52, 60], 'p09'],
  [42, 'Palmito à grega', 'Mussarela, palmito, tomate, requeijão, orégano e azeitona', [44, 52, 60], 'p09'],
  [43, 'Paulista', 'Mussarela, bacon, milho, presunto, requeijão, orégano e azeitona', [44, 52, 60], 'p01'],
  [44, 'Pepperoni', 'Mussarela, pepperoni, cebola, orégano e azeitona', [46, 54, 64], 'p02'],
  [45, 'Peruana', 'Mussarela, peito de peru, tomate, cebola, orégano e azeitona', [44, 52, 60], 'p12'],
  [46, 'Peruana especial', 'Mussarela, bacon, cebola, requeijão, tomate, peito de peru, orégano e azeitona', [46, 54, 64], 'p12'],
  [47, 'Portuguesa', 'Mussarela, presunto, ovo, ervilha, cebola, orégano e azeitona', [42, 50, 58], 'p01'],
  [48, 'Portuguesa especial', 'Mussarela, presunto, calabresa moída, ovo, cebola roxa, ervilha, milho, orégano e azeitona', [46, 54, 64], 'p19'],
  [49, 'Rúcula com tomate seco', 'Mussarela, rúcula, tomate seco, orégano e azeitona', [42, 50, 58], 'p14'],
  [50, 'Siciliana', 'Mussarela, alho frito, escarola, palmito, parmesão, requeijão, tomate, orégano e azeitona', [46, 54, 64], 'p05'],
  [51, 'Strogonoff de carne', 'Mussarela, carne, champignon, molho, batata palha, orégano e azeitona', [46, 54, 64], 'p13'],
  [52, 'Toscana', 'Mussarela, bacon, calabresa moída, cebola roxa, orégano e azeitona', [44, 52, 60], 'p15'],
  [53, 'Vegetariana', 'Mussarela, cenoura, brócolis, milho, palmito, provolone, tomate, orégano e azeitona', [44, 52, 60], 'p22'],
  [54, 'Dois queijos', 'Mussarela, gorgonzola, orégano e azeitona', [40, 48, 56], 'p00'],
  [55, 'Três queijos', 'Mussarela, parmesão, requeijão, orégano e azeitona', [40, 48, 56], 'p00'],
  [56, 'Quatro queijos', 'Mussarela, requeijão, parmesão, provolone, orégano e azeitona', [46, 54, 64], 'p21'],
  [57, 'Quatro queijos tradicional', 'Mussarela, gorgonzola, parmesão, provolone, orégano e azeitona', [46, 54, 64], 'p21'],
  [58, 'Cinco queijos', 'Mussarela, requeijão, provolone, parmesão, cheddar, orégano e azeitona', [46, 54, 64], 'p04']
];

/* Pizzas doces: sem foto (não há foto real nem ilustrativa adequada) */
const DOCES = [
  [59, 'Banana', 'Banana, leite condensado, canela', [40, 48, 56]],
  [60, 'Brigadeiro', 'Leite condensado, chocolate, chocolate granulado', [40, 48, 56]],
  [61, 'Chocolate', 'Leite condensado, chocolate', [38, 46, 54]],
  [62, 'Confete', 'Chocolate, confete e chocolate granulado', [40, 48, 56]],
  [63, 'Floresta negra', 'Leite condensado, chocolate, cereja, chocolate granulado', [40, 48, 56]],
  [64, 'Prestígio', 'Leite condensado, chocolate, coco ralado', [40, 48, 56]],
  [65, 'Romeu e Julieta', 'Mussarela, goiabada', [38, 46, 54]],
  [66, 'Sensação', 'Leite condensado, chocolate, morango', [40, 48, 56]],
  [67, 'Banana flambada', 'Banana, chocolate branco, canela', [40, 48, 56]]
];

const BORDAS = [
  ['Requeijão', 12],
  ['Cheddar', 12],
  ['Mussarela com alho frito', 14],
  ['Calabresa moída', 14],
  ['Chocolate', 14]
];

const BEBIDAS = [
  ['Água sem gás 500 ml', 3],
  ['Água com gás 500 ml', 4],
  ['Coca-Cola lata 350 ml', 6],
  ['Pepsi lata 350 ml', 5],
  ['Sprite lata 350 ml', 5],
  ['Sukita lata 350 ml', 5],
  ['Guaraná lata 350 ml', 5],
  ['Schweppes lata 350 ml', 6],
  ['Funada Tubaína 2 L', 10],
  ['Guaraná Antarctica 2 L', 12],
  ['Sukita 2 L', 10],
  ['Sprite 2 L', 12],
  ['Coca-Cola 2 L', 15],
  ['Coca-Cola Zero 2 L', 15],
  ['Sucos', 10],
  ['Cervejas', 6]
];

/* Avaliações reais 5 estrelas do Google Maps (transcritas da gravação de tela) */
const AVALIACOES = [
  { nome: 'Joice Ferrari Simão', quando: 'há 4 anos', texto: 'MELHOR PIZZA DE PRUDENTE, e quem falar o contrário é porque comeu errado, vai comer de novo... Fã número 1 aqui 🥰🤗' },
  { nome: 'Adriana hiratahirota', quando: 'há 2 anos', texto: 'Pizza de deliciosa 😋 😋 eu particularmente gosto muito das pizzas da calabria. Super recomendo. Atendimento excelente ! Parabéns a equipe calabria' },
  { nome: 'Thalles Gabriel', quando: 'há 5 anos', texto: 'O atendimento é ótimo, a pizza é bom demais' }
];
