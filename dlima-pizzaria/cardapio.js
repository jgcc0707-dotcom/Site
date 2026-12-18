/* D'Lima Pizzaria — dados do cardápio digital.
   Fonte: cardápio oficial publicado no catálogo do WhatsApp Business da pizzaria (dez/2026).
   Para atualizar preços ou sabores, edite somente este arquivo.
   Itens marcados em CONFIG.confirmar ainda precisam de confirmação da pizzaria. */
const CONFIG={
  nome:"D'Lima Pizzaria",
  whatsapp:'5518996886651',              // WhatsApp oficial (catálogo e Facebook)
  whatsappTexto:'(18) 99688-6651',
  fixo:'(18) 3324-6651',
  fixoTel:'+551833246651',
  instagram:'dlimapizzariassis',          // @ informado no cardápio oficial
  facebookUrl:'',                          // A CONFIRMAR: link oficial da página do Facebook
  endereco:'Rua José Gomes de Araújo, 35 – Conj. Hab. Assis IV (Cohab 4), Assis – SP',
  referencia:'Atrás da rodoviária',
  mapsUrl:'https://www.google.com/maps/search/?api=1&query='+encodeURIComponent("D'Lima Pizzaria, R. José Gomes de Araújo, 35, Assis - SP"),
  // 0=domingo ... 6=sábado. Segunda fechada; terça a domingo, 18h às 23h59
  horario:{dias:[0,2,3,4,5,6],abre:[18,0],fecha:[23,59],texto:'Terça a domingo, das 18h às 23h59',folga:'Segunda-feira'},
  taxaEntrega:null,                        // A CONFIRMAR: taxa de entrega por bairro
  retirada:true,                           // A CONFIRMAR: retirada no local ("conforme confirmação")
  // Cardápio oficial: "Pagamento somente à vista", "Não aceitamos cheque", bandeiras Visa e Mastercard
  pagamentos:[
    {id:'visa',nome:'Cartão Visa (na entrega)',troco:false},
    {id:'master',nome:'Cartão Mastercard (na entrega)',troco:false},
    {id:'din',nome:'Dinheiro',troco:true}
  ],
  borda:{sabores:['Mussarela','Requeijão Scala','Cheddar'],preco:[10,13,15]},
  google:{nota:'4,6',total:305},
  facebookRec:{pct:100,total:56},
  atendimento:{
    boasVindas:'Olá! Seja muito bem-vindo(a) à D\'Lima Pizzaria! 🍕 É um prazer atender você! Como podemos ajudar?',
    confirmacao:'Recebemos as informações do seu pedido! 🍕 Agora nossa equipe poderá conferir os detalhes e confirmar o atendimento pelo WhatsApp. Obrigado por escolher a D\'Lima Pizzaria!',
    foraHorario:'Olá! Agradecemos por entrar em contato com a D\'Lima Pizzaria. No momento estamos fora do nosso horário de funcionamento. Nosso atendimento acontece de terça a domingo, das 18h às 23h59. Será um prazer atender você!'
  },
  confirmar:['Autorização de uso de nome, logo, cardápio e avaliações','Taxa de entrega','Retirada no local','Pix e cartão de crédito/débito','Link oficial do Facebook','CEP (Google: 19804-737 · Facebook: 19807-806)']
};
const TAM=['P','M','G'];
const TAMN=['Pequena','Média','Grande'];
const PIZZAS=[
["1", "Atum", "Mussarela, atum, cebola, tomate, azeitona", [45, 60, 65]],
["2", "Atum Especial", "Atum, requeijão Scala, ervilha, mussarela e azeitona", [45, 65, 70]],
["3", "Assisense", "Atum, cebola, cheddar, mussarela e bacon", [45, 65, 70]],
["4", "Aliche", "Mussarela, aliche, tomate fatiado, parmesão e azeitona", [45, 65, 70]],
["5", "Alho", "Mussarela, alho frito, tomate e azeitona", [45, 60, 65]],
["6", "Abobrinha", "Mussarela, abobrinha e azeitona", [45, 60, 65]],
["7", "Abobrinha da Si", "Calabresa moída, mussarela, abobrinha e azeitona", [45, 65, 70]],
["8", "Bacon", "Mussarela, bacon e azeitona", [45, 60, 65]],
["9", "Bacon Especial", "Mussarela, palmito, bacon, requeijão Scala, tomate e azeitona", [45, 65, 70]],
["10", "Baianinha", "Calabresa, cebola, pimenta, mussarela e azeitona", [45, 60, 65]],
["11", "Baiana", "Calabresa moída, ricota, tomate, pimenta, ervilha, ovo, cebola e azeitona", [45, 65, 70]],
["12", "Bambina", "Mussarela, palmito, requeijão Scala, parmesão e azeitona", [45, 65, 70]],
["13", "Americana", "Mussarela, bacon, ovo e azeitona", [45, 65, 70]],
["14", "Brócolis", "Brócolis, mussarela, tomate seco, alho e azeitona", [45, 65, 70]],
["15", "Brócolis Especial", "Brócolis, bacon, mussarela, palmito e azeitona", [45, 65, 70]],
["16", "Búfala", "Mussarela, búfala, tomate seco, rúcula e azeitona", [45, 65, 70]],
["17", "Bupiry", "Mussarela, búfala, manjericão, tomate seco, azeitona e requeijão Scala", [45, 65, 70]],
["18", "Calabresa", "Calabresa, cebola e azeitona", [45, 60, 65]],
["19", "Calabresa Especial", "Mussarela, calabresa, requeijão Scala, batata palha e azeitona", [45, 60, 65]],
["20", "Calabria", "Mussarela, palmito, calabresa e azeitona", [45, 65, 70]],
["21", "Scala", "Mussarela, requeijão Scala e azeitona", [45, 60, 65]],
["22", "Scala Especial", "Mussarela, calabresa, requeijão Scala, tomate seco e azeitona", [45, 65, 70]],
["23", "Cheddar", "Mussarela, requeijão Scala, cheddar e azeitona", [45, 60, 65]],
["24", "Cheddar Bacon", "Mussarela, pepperoni, cheddar, bacon e azeitona", [45, 65, 70]],
["25", "Cohab", "Presunto, palmito, milho, ervilha, requeijão Scala, mussarela e azeitona", [45, 65, 70]],
["26", "Caipira", "Mussarela, frango, milho, requeijão Scala e azeitona", [45, 65, 70]],
["27", "Champ", "Mussarela, champignon, bacon, tomate e azeitona", [45, 60, 65]],
["28", "Espanhola", "Presunto, lombo, aliche, cebola, mussarela, tomate e azeitona", [45, 65, 70]],
["29", "Escarola", "Escarola, aliche, mussarela e azeitona", [45, 60, 65]],
["29.1", "Escarola (com bacon)", "Escarola, bacon, mussarela e azeitona", [45, 60, 65]],
["30", "Escarola Light", "Escarola, manjericão, ricota, tomate e azeitona", [45, 60, 65]],
["31", "Escarola Tomate Seco", "Escarola, mussarela, tomate seco e azeitona", [45, 60, 65]],
["32", "Frango", "Frango, cebola, milho, requeijão Scala, mussarela e azeitona", [45, 65, 70]],
["33", "Frango Requeijão Scala", "Mussarela, frango, requeijão Scala e azeitona", [45, 60, 65]],
["34", "Frango Champignon", "Mussarela, strogonofe de frango, champignon e azeitona", [45, 60, 65]],
["35", "Frango Cheddar", "Mussarela, frango, cheddar, tomate seco e azeitona", [45, 65, 70]],
["36", "Florentina", "Mussarela, presunto, lombo, requeijão Scala e azeitona", [45, 65, 70]],
["37", "Gorgonzola", "Mussarela, gorgonzola e azeitona", [45, 65, 70]],
["38", "Italiana", "Palmito, frango, requeijão Scala, mussarela, tomate e azeitona", [45, 65, 70]],
["39", "Jardineira", "Frango, palmito, requeijão Scala e azeitona", [45, 60, 65]],
["40", "Lombo", "Mussarela, lombo, cebola, tomate e azeitona", [45, 60, 65]],
["41", "Lombo Requeijão Scala", "Mussarela, lombo, requeijão Scala e azeitona", [45, 60, 65]],
["42", "Lombo Cheddar", "Mussarela, lombo, cebola, cheddar, tomate e azeitona", [45, 65, 70]],
["43", "Lokal", "Mussarela, lombo, milho, cheddar, tomate seco e azeitona", [45, 65, 70]],
["44", "Mussarela", "Mussarela, tomate, azeitona", [45, 60, 65]],
["45", "Milho Verde", "Milho, cebola, mussarela, tomate e azeitona", [45, 60, 65]],
["46", "Milho Requeijão Scala", "Mussarela, requeijão Scala, milho, tomate e azeitona", [45, 60, 65]],
["47", "Magrela", "Mussarela, rúcula, tomate seco e azeitona", [45, 65, 70]],
["48", "Marguerita", "Mussarela, manjericão, tomate, parmesão e azeitona", [45, 60, 65]],
["49", "Napolitana", "Mussarela, tomate seco, parmesão e azeitona", [45, 65, 70]],
["50", "Palmito", "Palmito, cebola, mussarela, tomate e azeitona", [45, 60, 65]],
["51", "Paulista", "Mussarela, calabresa, cebola, tomate e azeitona", [45, 60, 65]],
["52", "Portuguesa", "Mussarela, palmito, cebola, ovo, ervilha, presunto e azeitona", [45, 60, 65]],
["53", "Presunto", "Mussarela, presunto, tomate e azeitona", [45, 60, 65]],
["54", "Pepperoni", "Mussarela, pepperoni e azeitona", [45, 60, 65]],
["55", "Pepperoni Especial", "Mussarela, cheddar, requeijão Scala, pepperoni e azeitona", [45, 65, 70]],
["56", "Provolone", "Mussarela, provolone e azeitona", [45, 60, 65]],
["57", "Ricota", "Mussarela, ricota, bacon, cebola, tomate e azeitona", [45, 60, 65]],
["58", "Rústica", "Mussarela, ovo, cebola, tomate, milho, requeijão Scala e azeitona", [45, 60, 65]],
["59", "Strogonoff", "Mussarela, strogonoff de frango, champignon e batata palha", [45, 60, 65]],
["60", "Traviata", "Mussarela, palmito, requeijão Scala, tomate e azeitona", [45, 60, 65]],
["61", "Toscana", "Calabresa moída, mussarela, tomate e azeitona", [45, 60, 65]],
["62", "Vegetariana", "Mussarela, pimentão, cebola, champignon, tomate, manjericão e azeitona", [45, 60, 65]],
["63", "Nordestina", "Carne seca, mussarela, cebola, requeijão Scala, tomate e azeitona", [45, 65, 70]],
["64", "4 Queijos", "Mussarela, provolone, requeijão Scala, parmesão e azeitona", [45, 60, 65]],
["65", "5 Queijos", "Mussarela, provolone, requeijão Scala, gorgonzola, parmesão e azeitona", [45, 65, 70]],
["66", "6 Queijos", "Mussarela, provolone, requeijão Scala, gorgonzola, parmesão, cheddar e azeitona", [45, 65, 70]]
];
const CALZONES=[
["67", "Calzone Atum", "Atum, mussarela, cebola, tomate e azeitona", [45, 60, 65]],
["68", "Calzone Bambina", "Mussarela, palmito, requeijão Scala, parmesão e azeitona", [45, 60, 65]],
["69", "Calzone Brócolis", "Brócolis, ovo, cebola, ervilha, palmito, requeijão Scala, mussarela, tomate seco", [45, 60, 65]],
["70", "Calzone Caipira", "Frango, milho, tomate, requeijão Scala e azeitona", [45, 60, 65]],
["71", "Calzone Especial", "Atum, palmito, cebola, ervilha, azeitona e mussarela", [45, 60, 65]],
["72", "Calzone Frango", "Frango, requeijão Scala e azeitona", [45, 60, 65]],
["73", "Calzone Frango Cheddar", "Frango, palmito, milho, cheddar, mussarela e azeitona", [45, 60, 65]],
["74", "Calzone Palmito", "Mussarela, palmito, cebola, tomate e azeitona", [45, 60, 65]],
["75", "Calzone Ricota", "Ricota, tomate, cebola, bacon, mussarela e azeitona", [45, 60, 65]],
["76", "Calzone 4 Queijos", "Mussarela, cheddar, requeijão Scala, pepperoni e azeitona", [45, 60, 65]]
];
const MODA=[
["77", "Moda da Casa nº 77", "Atum, palmito, cebola, ovo, ervilha. Coberta com massa fina, mussarela e parmesão", [60, 75, 85]],
["78", "Moda da Casa nº 78", "Atum, palmito, requeijão Scala, cebola, ervilha, milho e ovo. Coberta com massa fina, mussarela e parmesão", [60, 75, 85]],
["79", "Moda da Casa nº 79", "Brócolis, palmito, ovo, batata palha, requeijão Scala. Coberta com massa fina, mussarela e parmesão", [60, 75, 85]],
["80", "Moda da Casa nº 80", "Brócolis, requeijão Scala, tomate seco, ervilha e ovo. Coberta com massa fina, mussarela e parmesão", [60, 75, 85]],
["81", "Moda da Casa nº 81", "Calabresa, cebola, requeijão Scala, batata palha e pimenta. Coberta com massa fina, mussarela e parmesão", [60, 75, 85]],
["82", "Moda da Casa nº 82", "Calabresa, cebola, pimenta, ovo, azeitona, palmito. Coberta com massa fina, mussarela e parmesão", [60, 75, 85]],
["83", "Moda da Casa nº 83", "Mussarela, provolone, requeijão Scala, gorgonzola. Coberta com massa fina, mussarela e parmesão", [60, 75, 85]],
["84", "Moda da Casa nº 84", "Mussarela, milho, requeijão Scala, ervilha, ovo, tomate seco. Coberta com massa fina, mussarela e parmesão", [60, 75, 85]],
["85", "Moda da Casa nº 85", "Frango, milho, cebola, requeijão Scala, azeitona. Coberta com massa fina, mussarela e parmesão", [60, 75, 85]],
["86", "Moda da Casa nº 86", "Frango, palmito, cheddar, milho, ervilha, tomate. Coberta com massa fina, mussarela e parmesão", [60, 75, 85]],
["87", "Seja Você o Pizzaiollo", "Monte sua pizza: até 6 sabores", [60, 75, 85]]
];
const DOCES=[
["88", "Banana", "Mussarela, açúcar, canela e banana", [45, 60, 65]],
["89", "Banana Doce", "Doce de leite, banana, açúcar e canela", [45, 60, 65]],
["90", "Banana Especial", "Chocolate, doce de leite e banana", [45, 60, 65]],
["91", "Branco no Preto", "Chocolate branco e granulado", [45, 60, 65]],
["92", "Brigadeiro", "Chocolate e granulado", [45, 60, 65]],
["93", "Chocolate", "Chocolate", [45, 60, 65]],
["94", "Chocolate Branco", "Chocolate branco e cereja", [45, 60, 65]],
["95", "Choconana", "Banana, chocolate e granulado", [45, 60, 65]],
["96", "Floresta Negra", "Chocolate, granulado e cereja", [45, 60, 65]],
["97", "Prestígio", "Chocolate, coco ralado e cereja", [45, 60, 65]],
["98", "Mesclado", "Chocolate ao leite e chocolate branco", [45, 60, 65]],
["99", "Romeu e Julieta", "Goiabada e mussarela", [45, 60, 65]],
["100", "Morango", "Morango, chocolate e granulado", [45, 60, 65]]
];
const PORCOES=[['Batata Frita',40],['Batata Queijo',45],['Batata Queijo e Bacon',50]];
const SUCO_SABORES=['Abacaxi','Abacaxi com Hortelã','Acerola','Limão','Maracujá','Morango'];
const SUCOS=[...SUCO_SABORES.map(s=>['Suco de '+s+' (com água)',12,'agua']),...SUCO_SABORES.map(s=>['Suco de '+s+' (com leite)',15,'leite'])];
const BEBIDAS=[
  ['Conti Cola 600 ml',7,'600'],['Conti Guaraná 600 ml',7,'600'],
  ['Coca-Cola 1 litro',12,'1l'],['Coca-Cola Zero 1 litro',12,'1l'],['Guaraná Antarctica 1 litro',10,'1l'],['Pepsi 1 litro',10,'1l'],['Sukita 1 litro',10,'1l'],
  ['Coca-Cola 2 litros',19,'2l'],['Coca-Cola Zero 2 litros',19,'2l'],['Conti Cola 2 litros',14,'2l'],['Conti Cola Zero 2 litros',14,'2l'],['Conti Guaraná 2 litros',14,'2l'],['Conti Guaraná Zero 2 litros',14,'2l'],['Conti Laranja 2 litros',14,'2l'],['Conti Limão 2 litros',14,'2l'],['Guaraná Antarctica 2 litros',17,'2l'],['Sukita 2 litros',17,'2l'],
  ['Burguesa',5,'cv'],['Conti Zero',5,'cv'],['Antarctica',6,'cv'],['Sub Zero',6,'cv'],['Brahma',7,'cv'],['Budweiser',7,'cv'],['Duplo Malte',7,'cv'],['Moinho Real',7,'cv'],['Skol',7,'cv'],['Smith 44',7,'cv'],['Spaten',7,'cv'],['Ice',8,'cv'],
  ['Água',3,'ou'],['Água com gás',4,'ou'],['Del Valle 1 litro',9,'ou'],['Monster (energético)',14,'ou']
];
/* Avaliações 5 estrelas do Google, texto original (vistas no perfil da pizzaria em dez/2026) */
const AVALIACOES=[
  {nome:'Aline',info:'Local Guide',quando:'há 1 ano',texto:'Pizza com preço justo e é uma delícia. Atendimento foi muito gentil, a pizza foi feita muito rapidamente e veio bem recheada, recomendo muito. Sabor nordestina com rústica'},
  {nome:'Ricardo Paterno',info:'Local Guide',quando:'há 9 meses',texto:'Pizza maravilhosa! Muito bem recheada e com ingredientes de primeira qualidade. E o Catupiry é o original mesmo, parabéns!'}
];
