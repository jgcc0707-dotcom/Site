/* Pizzaria Delícias da Jú — dados do cardápio digital.
   Fonte: cardápio oficial em PDF (10 páginas) enviado pela pizzaria.
   Para atualizar preços ou produtos, edite somente este arquivo. */
const CONFIG={
  nome:'Pizzaria Delícias da Jú',
  whatsapp:'5519978230336',
  whatsappTexto:'(19) 97823-0336',
  tel:'+5519978230336',
  instagram:'deliiciasdaju_',            // perfil mostrado no print do Instagram
  endereco:'Rua Felinto de Almeida, 140 – Jardim São Marcos, Campinas – SP, 13082-200',
  mapsUrl:'https://www.google.com/maps/search/?api=1&query='+encodeURIComponent('Pizzaria Delícias da Ju, Rua Felinto de Almeida, 140, Jardim São Marcos, Campinas - SP, 13082-200'),
  // 0=domingo ... 6=sábado
  horario:{dias:[0,2,3,4,5,6],abre:[18,0],fecha:[23,30],texto:'Terça a domingo, das 18h às 23h30'},
  taxaEntrega:null,                       // a confirmar com a pizzaria
  // bandeiras impressas no rodapé do cardápio oficial
  pagamentos:['Pix','Cartão Visa','Cartão Mastercard','Cartão Hipercard','Cartão Elo']
};

/* tamanhos impressos no cardápio */
const T3=[{n:'4 fatias',cm:'25 cm'},{n:'8 fatias',cm:'35 cm'},{n:'12 fatias',cm:'40 cm'}];
const T1=[{n:'8 fatias',cm:'35 cm'}];
const TRAD=[39.90,66.90,76.90], ESP=[46.90,72.90,82.90], GOUR=[49.90,76.90,86.90];

const CATS=[
 {id:'tradicionais',nome:'Pizzas tradicionais',tipo:'pizza',tam:T3,itens:[
  ['Calabresa com bacon','Molho, mussarela, calabresa, cebola, catupiry, azeitona, orégano',TRAD],
  ['Frango com requeijão','Molho, mussarela, frango, milho, requeijão, azeitona, orégano',TRAD],
  ['Frango caipira','Molho, mussarela, frango, milho, catupiry, tomate, bacon, azeitona, orégano',TRAD],
  ['Moda da Casa Delícia da Ju','Molho, mussarela, calabresa, bacon, tomate cereja, requeijão, pimenta biquinho, azeitona e orégano',TRAD],
  ['Margarita','Molho, mussarela, tomate, catupiry, azeitona, orégano, manjericão',TRAD],
  ['Portuguesa','Molho, mussarela, presunto, ervilha, ovo, cebola, catupiry, azeitona, bacon e orégano',TRAD],
  ['Abobrinha','Molho, mussarela, abobrinha, bacon, catupiry, alho frito, azeitona, orégano',TRAD],
  ['Americana','Molho, mussarela, presunto, ovo, cebola, azeitona, catupiry, orégano',TRAD],
  ['Brasileirinha especial','Molho, mussarela, calabresa ralada, cebola, pimenta biquinho, requeijão, azeitona e orégano',TRAD],
  ['Baiana especial','Molho, mussarela, calabresa ralada, cebola, azeitona, bacon, catupiry, pimentão e orégano',TRAD],
  ['Calabresa','Orégano',TRAD]
 ]},
 {id:'especiais',nome:'Pizzas especiais',tipo:'pizza',tam:T3,itens:[
  ['Atum','Molho, mussarela, atum, tomate, cebola, catupiry, azeitona e orégano',ESP],
  ['Bacon','Molho, mussarela, tomate, catupiry, azeitona, orégano, bacon',ESP],
  ['Brócolis','Molho, mussarela, brócolis, alho frito, requeijão, bacon, tomate, azeitona e orégano',ESP],
  ['3 Queijos','Molho, mussarela, tomate, catupiry, parmesão ralado, azeitona e orégano',ESP],
  ['4 Queijos','Molho, mussarela, catupiry, provolone, gorgonzola, azeitona e orégano',ESP],
  ['Strogonoff de frango','Molho, mussarela, strogonoff, catupiry, azeitona, orégano, batata palha',ESP],
  ['Lombinho','Molho, mussarela, lombo, tomate, catupiry, milho, azeitona e orégano',ESP],
  ['Peito de peru','Molho, mussarela, peito de peru, tomate, catupiry, milho, azeitona e orégano',ESP]
 ]},
 {id:'gourmet',nome:'Pizzas gourmet',tipo:'pizza',tam:T3,itens:[
  ['Carne seca com queijo coalho','Molho, mussarela, carne seca, bacon, tomate cereja, requeijão, queijo coalho, azeitona e orégano',GOUR],
  ['Carne seca com pimenta biquinho','Molho, mussarela, carne seca, bacon, requeijão, tomate cereja, pimenta biquinho, azeitona e orégano',GOUR],
  ['Costela com rúcula','Molho, mussarela, costela desfiada, tomate, catupiry, azeitona, orégano, rúcula, provolone ralado',GOUR],
  ['Cupim com pimenta biquinho','Molho, mussarela, cupim desfiado, tomate, catupiry, azeitona, pimenta biquinho e orégano',GOUR],
  ['Pernil com vinagrete','Molho, mussarela, pernil desfiado, vinagrete, catupiry, azeitona e orégano',GOUR],
  ['Palmito','Molho, mussarela, requeijão, palmito, ovo, ervilha, tomate cereja, cebola, bacon, azeitona e orégano',GOUR]
 ]},
 {id:'doces',nome:'Pizzas doces',tipo:'pizza',tam:T1,itens:[
  ['Brigadeiro','',[72.90]],
  ['Brigadeiro com morango','',[72.90]],
  ['Doce de leite','',[72.90]],
  ['Banana com doce de leite','',[72.90]],
  ['Ninho','',[72.90]],
  ['2 Amores','Chocolate ao leite / chocolate branco',[72.90]]
 ]},
 {id:'lanches',nome:'Hambúrgueres e lanches',tipo:'simples',itens:[
  ['X-Tudo','Pão, hambúrguer, bacon, ovo, presunto, queijo e salada',28.00],
  ['X-Tudão','Pão, hambúrguer, calabresa, bacon, ovo, salsicha, catupiry, cheddar, batata palha, milho, presunto, queijo e salada',33.00],
  ['X-Frango Tudo','Pão, filé de frango, hambúrguer, ovo, salsicha, calabresa, bacon, mussarela, presunto, milho, batata palha, cheddar e requeijão, alface e tomate',37.00],
  ['X-Linguiça','Baguete, bacon, queijo, ovo, cebola, alface e tomate',37.00],
  ['Misto quente','Pão, presunto e queijo',18.00],
  ['X-Burguer','Pão, hambúrguer e queijo',16.00],
  ['X-Salada','Pão, hambúrguer, presunto, queijo e salada',18.00],
  ['X-Egg','Pão, hambúrguer, ovo, presunto, queijo e salada',24.00],
  ['X-Bacon','Pão, hambúrguer, bacon, presunto, queijo e salada',25.00]
 ]},
 {id:'porcoes',nome:'Porções',tipo:'simples',itens:[
  ['Porção de batata simples','',30.00],
  ['Porção de batata especial','',40.00],
  ['Porção de batata com calabresa','',68.90],
  ['Porção de frango à passarinho','',69.90],
  ['Porção de filé com fritas','',78.90]
 ]},
 {id:'bebidas',nome:'Bebidas',tipo:'bebida',grupos:[
  ['Latas',[['Coca-Cola lata 350 ml',6.00],['Fanta Laranja lata 350 ml',6.00],['Fanta Uva lata 350 ml',6.00],['Sprite lata',6.00],['Guaraná lata',6.00]]],
  ['Refrigerantes 1 L a 2,5 L',[['Coca-Cola 2,5 L',18.00],['Coca-Cola 2 L',16.00],['Coca-Cola 1 L',11.00],['Fanta Laranja 2 L',16.00],['Fanta Uva 2 L',16.00],['Sprite 2 L',16.00],['Xereta 2 L Guaraná',9.00],['Xereta 2 L Laranja',9.00],['Xereta 2 L Maçã',9.00],['Xereta 2 L Abacaxi',9.00],['Xereta 2 L Itubaína',9.00],['Xereta 2 L Uva',9.00],['Xereta 2 L Limão',9.00]]],
  ['Sucos',[['Suco Tampico 2 L',15.00],['Suco Del Valle 1,5 L',13.00],['Suco Del Valle 1 L',10.00],['Suco Del Valle (uva, cítrico, laranja)',6.00]]],
  ['Águas',[['Água 1,5 L',5.00],['Água',3.50],['Água com gás',4.00]]],
  ['Cervejas',[['Cerveja lata Brahma',5.00],['Cerveja lata Skol',5.00],['Cerveja barrigudinha garrafa Brahma',5.00],['Cerveja barrigudinha garrafa Skol',5.00]]]
 ]}
];
