/**
 * Pizzaria & Choperia Nº 1 — conteúdo do site.
 * Itens e descrições: cardápio oficial da casa (PDF). O cardápio NÃO traz preços:
 * preencha `preco` (ex.: 59.9) para exibir o valor; `null` = sem preço exibido.
 *
 * CAMPOS EDITÁVEIS da loja: deixe '' para esconder no site.
 *   whatsapp → só dígitos com DDI e DDD, ex.: '5518999999999'
 *   horarios → lista [['Terça a domingo', '18h às 23h30'], …]
 *   historia → parágrafo com a história da casa (ano de fundação, família etc.)
 *   precoRodizio → ex.: 'R$ 59,90 por pessoa'
 *   promocoes → [{ titulo: 'Terça do rodízio', texto: '…', foto: 'pizza-2' }, …]
 *   destaques → fotos (nome do arquivo em img/) dos itens exibidos em "Da casa para a sua mesa"
 * DEMONSTRAÇÃO: preços, rodízio e promoções abaixo são fictícios (precosDemo: true).
 *   Troque pelos valores reais e mude precosDemo para false.
 * Fotos marcadas como ilustrativas até a casa enviar as próprias (pasta img/).
 */
window.N1 = {
 "config": {
  "nome": "Pizzaria & Choperia Nº 1",
  "curto": "Nº 1",
  "frase": "Uma experiência de sabores para todos os momentos.",
  "endereco": "Av. Coronel José Soares Marcondes, 3.711",
  "cidade": "",
  "instagram": "@pizzaria_n1",
  "whatsapp": "",
  "telefone": "",
  "horarios": [],
  "mensagemWhatsapp": "Olá, Nº 1! Gostaria de fazer um pedido:",
  "historia": "",
  "precoRodizio": "R$ 59,90 por pessoa",
  "promocoes": [
   {
    "titulo": "Terça do rodízio",
    "texto": "Rodízio completo de pizzas salgadas e doces por R$ 49,90 por pessoa, toda terça."
   },
   {
    "titulo": "Combo casal",
    "texto": "1 pizza grande salgada + 1 broto doce + 2 chopps por R$ 99,90."
   },
   {
    "titulo": "Happy hour do chopp",
    "texto": "Chopp 250 ml com 30% de desconto de segunda a quinta, das 18h às 20h."
   }
  ],
  "destaques": [
   "calabresa",
   "portuguesa",
   "quatro-queijos",
   "rucula",
   "tomate-seco",
   "kitkat"
  ],
  "precosDemo": true
 },
 "rodizio": {
  "salgadas": [
   "Abobrinha",
   "Alho e Óleo",
   "Atum",
   "Baiana",
   "Berinjela",
   "Brócolis",
   "Calabresa",
   "Catufrango",
   "Civeta",
   "Escarola",
   "Espanhola",
   "Frango c/ Milho",
   "Mussarela",
   "Nº 1",
   "Portuguesa",
   "Palmito",
   "Quatro Queijos",
   "Romana",
   "Rúcula",
   "Strogonoff"
  ],
  "doces": [
   "Abóbora com Coco",
   "Açaí",
   "Banana",
   "Banana com Chocolate",
   "Califórnia",
   "Chocolate",
   "Ferrero Rocher",
   "Kit Kat",
   "Leite Ninho",
   "Nutella",
   "M&M’s",
   "Prestígio",
   "Romeu e Julieta",
   "Sonho de Valsa",
   "Sorvete"
  ]
 },
 "categorias": [
  {
   "id": "pizzas",
   "nome": "Pizzas",
   "layout": "cards",
   "grupos": [
    {
     "titulo": "",
     "itens": [
      {
       "nome": "Alho e Óleo",
       "desc": "Mussarela, alho frito e azeitonas",
       "preco": 52.9,
       "foto": null
      },
      {
       "nome": "Aliche",
       "desc": "Mussarela, aliche e azeitonas",
       "preco": 62.9,
       "foto": null
      },
      {
       "nome": "Atum",
       "desc": "Atum, mussarela e azeitonas",
       "preco": 59.9,
       "foto": null
      },
      {
       "nome": "Brócolis",
       "desc": "Brócolis, tomates secos, alho frito e azeitonas",
       "preco": 58.9,
       "foto": null
      },
      {
       "nome": "Bacalhau",
       "desc": "Bacalhau desfiado ao molho, mussarela e azeitonas",
       "preco": 79.9,
       "foto": null
      },
      {
       "nome": "Baiana",
       "desc": "Mussarela, calabresa moída, cebola e azeitonas",
       "preco": 56.9,
       "foto": null
      },
      {
       "nome": "CatuFrango",
       "desc": "Peito de frango desfiado, catupiry, mussarela e azeitonas",
       "preco": 62.9,
       "foto": null
      },
      {
       "nome": "CatuFramilho",
       "desc": "Peito de frango desfiado, catupiry, milho, mussarela e azeitonas",
       "preco": 63.9,
       "foto": null
      },
      {
       "nome": "CatuFrango c/ Palmito",
       "desc": "Peito de frango desfiado, catupiry, palmito, mussarela e azeitonas",
       "preco": 66.9,
       "foto": null
      },
      {
       "nome": "Calabresa",
       "desc": "Mussarela, calabresa e azeitonas",
       "preco": 54.9,
       "foto": "calabresa"
      },
      {
       "nome": "CatuCalabresa",
       "desc": "Catupiry, mussarela, calabresa e azeitonas",
       "preco": 62.9,
       "foto": null
      },
      {
       "nome": "CatuBaiana",
       "desc": "Catupiry, mussarela, calabresa moída, cebola e azeitonas",
       "preco": 63.9,
       "foto": null
      },
      {
       "nome": "Camarão",
       "desc": "Camarão ao molho, mussarela e azeitonas",
       "preco": 82.9,
       "foto": null
      },
      {
       "nome": "CatuBacalhau",
       "desc": "Catupiry, bacalhau desfiado ao molho, mussarela e azeitonas",
       "preco": 84.9,
       "foto": null
      },
      {
       "nome": "CatuCamarão",
       "desc": "Catupiry, camarão ao molho, mussarela e azeitonas",
       "preco": 86.9,
       "foto": null
      },
      {
       "nome": "Catupiry",
       "desc": "Molho de tomate, catupiry, mussarela e azeitonas",
       "preco": 58.9,
       "foto": "catupiry"
      },
      {
       "nome": "Carne Seca",
       "desc": "Catupiry, carne seca desfiada, cebola, mussarela e azeitonas",
       "preco": 72.9,
       "foto": null
      },
      {
       "nome": "CatuLombo",
       "desc": "Catupiry, lombo canadense, cebola, mussarela e azeitonas",
       "preco": 64.9,
       "foto": null
      },
      {
       "nome": "Champignon",
       "desc": "Champignon, mussarela, tomate picado, cebola e azeitonas",
       "preco": 59.9,
       "foto": null
      },
      {
       "nome": "CatuChampignon",
       "desc": "Catupiry, champignon, mussarela, tomate, cebola e azeitonas",
       "preco": 65.9,
       "foto": null
      },
      {
       "nome": "CatuAtum",
       "desc": "Atum, catupiry, mussarela e azeitonas",
       "preco": 65.9,
       "foto": null
      },
      {
       "nome": "Escarola",
       "desc": "Escarola refogada, aliche, mussarela e azeitonas",
       "preco": 59.9,
       "foto": null
      },
      {
       "nome": "Espanhola",
       "desc": "Palmito, bacon, mussarela e azeitonas",
       "preco": 61.9,
       "foto": null
      },
      {
       "nome": "Frango",
       "desc": "Peito de frango desfiado, mussarela e azeitonas",
       "preco": 56.9,
       "foto": null
      },
      {
       "nome": "Frango com Milho",
       "desc": "Peito de frango desfiado, milho, mussarela e azeitonas",
       "preco": 57.9,
       "foto": null
      },
      {
       "nome": "Filé Mignon",
       "desc": "Filé em tiras, mussarela e azeitonas",
       "preco": 76.9,
       "foto": null
      },
      {
       "nome": "Lombo",
       "desc": "Mussarela, lombo canadense, cebola e azeitonas",
       "preco": 59.9,
       "foto": null
      },
      {
       "nome": "Marguerita",
       "desc": "Mussarela, tomate picado, manjericão e azeitonas",
       "preco": 54.9,
       "foto": "marguerita"
      },
      {
       "nome": "Mussarela",
       "desc": "Mussarela, tomates em rodelas e azeitonas",
       "preco": 52.9,
       "foto": "mussarela"
      },
      {
       "nome": "Milho Verde",
       "desc": "Mussarela, milho verde e azeitonas",
       "preco": 52.9,
       "foto": null
      },
      {
       "nome": "Pernil (Porco)",
       "desc": "Pernil defumado, cebola, azeitonas e mussarela",
       "preco": 63.9,
       "foto": null
      },
      {
       "nome": "Portuguesa à Moda",
       "desc": "Mussarela, presunto, calabresa, ervilha, ovos, cebola, bacon e azeitonas",
       "preco": 62.9,
       "foto": "portuguesa"
      },
      {
       "nome": "Pizza Nº 1",
       "desc": "Mussarela, tomate, calabresa, salame, creme de leite e azeitonas",
       "preco": 74.9,
       "foto": null
      },
      {
       "nome": "Pepperoni",
       "desc": "Mussarela, pepperoni e azeitonas",
       "preco": 62.9,
       "foto": null
      },
      {
       "nome": "Palmito",
       "desc": "Palmito, mussarela e azeitonas",
       "preco": 61.9,
       "foto": null
      },
      {
       "nome": "Palmito c/ Molho Rosé",
       "desc": "Palmito, mussarela, azeitonas e molho rosé",
       "preco": 65.9,
       "foto": null
      },
      {
       "nome": "CatuPalmito",
       "desc": "Catupiry, palmito, mussarela e azeitonas",
       "preco": 66.9,
       "foto": null
      },
      {
       "nome": "Romana",
       "desc": "Mussarela, aliche, cebola, tomate e azeitonas",
       "preco": 62.9,
       "foto": null
      },
      {
       "nome": "Rúcula",
       "desc": "Mussarela de búfala, tomate seco, rúcula e azeitonas",
       "preco": 66.9,
       "foto": "rucula"
      },
      {
       "nome": "Strogonoff",
       "desc": "Filé em pedaços ao molho com champignon",
       "preco": 74.9,
       "foto": null
      },
      {
       "nome": "Tomate Seco",
       "desc": "Mussarela, tomate seco, ervas finas e azeitonas",
       "preco": 63.9,
       "foto": "tomate-seco"
      },
      {
       "nome": "4 Queijos",
       "desc": "Catupiry, parmesão, provolone, mussarela e azeitonas",
       "preco": 66.9,
       "foto": "quatro-queijos"
      }
     ]
    }
   ]
  },
  {
   "id": "pizzas-doces",
   "nome": "Pizzas doces",
   "layout": "cards",
   "grupos": [
    {
     "titulo": "",
     "itens": [
      {
       "nome": "Califórnia",
       "desc": "Mussarela, figo, pêssego, abacaxi e cereja",
       "preco": 59.9,
       "foto": null
      },
      {
       "nome": "Catu Califórnia",
       "desc": "Mussarela, catupiry, figo, pêssego, abacaxi e cereja",
       "preco": 63.9,
       "foto": null
      },
      {
       "nome": "Banana",
       "desc": "Mussarela, banana, açúcar e canela",
       "preco": 52.9,
       "foto": null
      },
      {
       "nome": "Romeu e Julieta",
       "desc": "Mussarela e goiabada",
       "preco": 52.9,
       "foto": null
      },
      {
       "nome": "Chocolate",
       "desc": "Chocolate e cereja",
       "preco": 54.9,
       "foto": null
      },
      {
       "nome": "Kit Kat",
       "desc": "Nutella com 1 Kit Kat por cima de cada pedaço",
       "preco": 66.9,
       "foto": "kitkat"
      },
      {
       "nome": "Ferrero Rocher",
       "desc": "Nutella, castanha de caju e ½ Ferrero em cima de cada pedaço",
       "preco": 69.9,
       "foto": null
      },
      {
       "nome": "Sonho de Valsa",
       "desc": "Chocolate branco com Sonho de Valsa picado, ½ Sonho de Valsa em cima de cada pedaço e um fio de cobertura de chocolate",
       "preco": 62.9,
       "foto": null
      },
      {
       "nome": "Sorvete",
       "desc": "Nutella com 1 bola de sorvete de creme e uma casquinha por pedaço de pizza",
       "preco": 64.9,
       "foto": "sorvete"
      },
      {
       "nome": "Leite Ninho",
       "desc": "Nutella com leite Ninho polvilhado por cima e 1 fatia de morango por pedaço",
       "preco": 64.9,
       "foto": null
      },
      {
       "nome": "Brigadeiro",
       "desc": "Chocolate e cereja",
       "preco": 54.9,
       "foto": null
      },
      {
       "nome": "Confete",
       "desc": "Chocolate e confete",
       "preco": 56.9,
       "foto": null
      },
      {
       "nome": "Nutella",
       "desc": "Nutella e castanha de caju por cima",
       "preco": 66.9,
       "foto": "nutella"
      },
      {
       "nome": "Açaí",
       "desc": "Nutella com 1 bola de açaí por pedaço, castanha de caju, leite Ninho polvilhado por cima e morango",
       "preco": 64.9,
       "foto": null
      }
     ]
    }
   ]
  },
  {
   "id": "executivos",
   "nome": "Pratos executivos",
   "nota": "Carne bovina ou frango",
   "layout": "cards",
   "grupos": [
    {
     "titulo": "",
     "itens": [
      {
       "nome": "Filé à Parmegiana",
       "desc": "Com purê e arroz",
       "preco": 49.9,
       "foto": "parmegiana"
      },
      {
       "nome": "Filé ao Molho Madeira",
       "desc": "Com purê e arroz",
       "preco": 47.9,
       "foto": null
      },
      {
       "nome": "Filé Grelhado",
       "desc": "Com legumes e arroz",
       "preco": 42.9,
       "foto": null
      },
      {
       "nome": "Filé Grelhado",
       "desc": "Com fritas",
       "preco": 42.9,
       "foto": null
      },
      {
       "nome": "Filé Barretos Grelhado",
       "desc": "Com presunto, palmito, batata cozida, ervilhas, ovo e bacon, com arroz",
       "preco": 52.9,
       "foto": "barretos"
      }
     ]
    }
   ]
  },
  {
   "id": "files",
   "nome": "Filés",
   "layout": "list",
   "grupos": [
    {
     "titulo": "Frango",
     "itens": [
      {
       "nome": "Filé de Frango à Hollywood",
       "desc": "À milanesa, enrolado com queijo e presunto, legumes, frutas, purê e catupiry",
       "preco": 64.9,
       "foto": null
      },
      {
       "nome": "Filé de Frango à Carioca",
       "desc": "À milanesa com molho de tomate coberto com queijo, presunto, palmito, purê e banana à milanesa",
       "preco": 62.9,
       "foto": null
      },
      {
       "nome": "Supremo de Frango",
       "desc": "À milanesa com legumes, suflê de milho e purê",
       "preco": 66.9,
       "foto": null
      },
      {
       "nome": "Frango à Sidnei",
       "desc": "À milanesa com legumes, creme de leite, purê e fritas",
       "preco": 66.9,
       "foto": null
      },
      {
       "nome": "Filé de Frango Grelhado com Bacon",
       "desc": "",
       "preco": 59.9,
       "foto": null
      }
     ]
    },
    {
     "titulo": "Carne bovina",
     "itens": [
      {
       "nome": "Filé à Inglesa",
       "desc": "Filé alto, mal passado, com alho e óleo, batata sauté e arroz com ervilha",
       "preco": 99.9,
       "foto": null
      },
      {
       "nome": "Filé à Moda da Casa",
       "desc": "À milanesa com molho de tomate, presunto, ervilha, queijo, legumes, banana à milanesa, purê e fritas",
       "preco": 96.9,
       "foto": null
      },
      {
       "nome": "Filé à Carioca",
       "desc": "À milanesa com molho, queijo, palmito, presunto, ervilha, banana e purê",
       "preco": 99.9,
       "foto": null
      },
      {
       "nome": "Filé à Barretos",
       "desc": "Grelhado com presunto, palmito, batata cozida, ervilha, ovo e bacon",
       "preco": 104.9,
       "foto": "barretos"
      },
      {
       "nome": "Filé ao Molho Madeira",
       "desc": "Grelhado com molho madeira com champignon e purê",
       "preco": 99.9,
       "foto": null
      },
      {
       "nome": "Filé à Cubana",
       "desc": "À milanesa com legumes, ovo, fritas, figo e pêssego",
       "preco": 104.9,
       "foto": null
      },
      {
       "nome": "Filé com Palmito",
       "desc": "Grelhado com palmito na manteiga",
       "preco": 99.9,
       "foto": null
      },
      {
       "nome": "Filé com Brócolis",
       "desc": "Grelhado com brócolis e alho",
       "preco": 96.9,
       "foto": null
      },
      {
       "nome": "Filé à Hollywood",
       "desc": "À milanesa, enrolado com presunto e queijo, legumes, frutas, catupiry e purê",
       "preco": 102.9,
       "foto": null
      },
      {
       "nome": "Filé à Rio Grande",
       "desc": "Grelhado com fritas, farofa e banana à milanesa",
       "preco": 104.9,
       "foto": null
      },
      {
       "nome": "Filé com Fritas",
       "desc": "Grelhado",
       "preco": 92.9,
       "foto": null
      },
      {
       "nome": "Filé Medalhão",
       "desc": "Filé enrolado com bacon, molho madeira, champignon e purê",
       "preco": 106.9,
       "foto": null
      },
      {
       "nome": "Filé à Cavalo Acebolado",
       "desc": "Grelhado com ovo e cebola",
       "preco": 98.9,
       "foto": null
      },
      {
       "nome": "Filé à Parmegiana",
       "desc": "À milanesa com queijo, molho de tomate e purê",
       "preco": 104.9,
       "foto": "parmegiana"
      },
      {
       "nome": "À Milanesa",
       "desc": "À milanesa com fritas",
       "preco": 92.9,
       "foto": null
      },
      {
       "nome": "Filé Alho e Óleo",
       "desc": "Grelhado",
       "preco": 94.9,
       "foto": null
      },
      {
       "nome": "Strogonoff c/ Fritas",
       "desc": "Pedaços de filé ao molho e champignon, acompanhado de fritas",
       "preco": 92.9,
       "foto": null
      }
     ]
    }
   ]
  },
  {
   "id": "pratos",
   "nome": "Pratos e porções",
   "layout": "list",
   "grupos": [
    {
     "titulo": "Pratos especiais",
     "itens": [
      {
       "nome": "Galinhada",
       "desc": "Frango na junta ao molho, com ervilha, arroz e palmito",
       "preco": 69.9,
       "foto": null
      },
      {
       "nome": "Strogonoff de Frango",
       "desc": "Arroz ao molho de tomate com frango em cubos",
       "preco": 64.9,
       "foto": null
      },
      {
       "nome": "Canja de Frango",
       "desc": "Com frango desfiado e arroz",
       "preco": 34.9,
       "foto": null
      }
     ]
    },
    {
     "titulo": "Massas",
     "itens": [
      {
       "nome": "Espaguete Parisiense",
       "desc": "Frango, ervilha, presunto, palmito e mussarela",
       "preco": 59.9,
       "foto": null
      },
      {
       "nome": "Espaguete Alho e Óleo",
       "desc": "Com molho de tomate e carne moída",
       "preco": 44.9,
       "foto": null
      },
      {
       "nome": "Espaguete Bolonhesa",
       "desc": "",
       "preco": 49.9,
       "foto": null
      },
      {
       "nome": "Lasanha ao Molho Branco",
       "desc": "Com presunto",
       "preco": 56.9,
       "foto": null
      },
      {
       "nome": "Lasanha à Bolonhesa",
       "desc": "Com molho de tomate e carne moída",
       "preco": 56.9,
       "foto": null
      }
     ]
    },
    {
     "titulo": "Saladas",
     "itens": [
      {
       "nome": "Completa",
       "desc": "Palmito, alface, tomate, legumes, presunto, cebola, azeitonas e queijo",
       "preco": 39.9,
       "foto": null
      },
      {
       "nome": "Palmito e Azeitona",
       "desc": "",
       "preco": 34.9,
       "foto": null
      },
      {
       "nome": "Alface, Tomate, Cebola e Azeitona",
       "desc": "",
       "preco": 26.9,
       "foto": null
      }
     ]
    },
    {
     "titulo": "Porções",
     "itens": [
      {
       "nome": "Provolone à Doré",
       "desc": "",
       "preco": 49.9,
       "foto": null
      },
      {
       "nome": "Salame",
       "desc": "",
       "preco": 39.9,
       "foto": null
      },
      {
       "nome": "Calabresa Acebolada",
       "desc": "",
       "preco": 42.9,
       "foto": null
      },
      {
       "nome": "Filé Aperitivo Acebolado",
       "desc": "",
       "preco": 79.9,
       "foto": null
      },
      {
       "nome": "Frango a Passarinho c/ Bacon e Polenta Frita",
       "desc": "",
       "preco": 64.9,
       "foto": "porcoes"
      },
      {
       "nome": "Fritas",
       "desc": "",
       "preco": 32.9,
       "foto": null
      },
      {
       "nome": "Arroz Branco",
       "desc": "",
       "preco": 14.9,
       "foto": null
      },
      {
       "nome": "Arroz com Milho",
       "desc": "",
       "preco": 18.9,
       "foto": null
      },
      {
       "nome": "Arroz à Grega",
       "desc": "",
       "preco": 22.9,
       "foto": null
      },
      {
       "nome": "Torrada com Provolone e Alho",
       "desc": "",
       "preco": 36.9,
       "foto": null
      },
      {
       "nome": "Carne de Sol",
       "desc": "Com torradas na manteiga",
       "preco": 84.9,
       "foto": null
      },
      {
       "nome": "Carpaccio",
       "desc": "Fatias finas de carne, com molho de mostarda, alcaparra e parmesão",
       "preco": 54.9,
       "foto": null
      }
     ]
    },
    {
     "titulo": "Lanches",
     "itens": [
      {
       "nome": "Americano no Pão",
       "desc": "",
       "preco": 22.9,
       "foto": null
      },
      {
       "nome": "Americano no Prato",
       "desc": "",
       "preco": 26.9,
       "foto": null
      },
      {
       "nome": "Marta Rocha",
       "desc": "",
       "preco": 27.9,
       "foto": null
      },
      {
       "nome": "Cheese Salada",
       "desc": "",
       "preco": 26.9,
       "foto": null
      },
      {
       "nome": "Cheese Bacon",
       "desc": "",
       "preco": 29.9,
       "foto": null
      },
      {
       "nome": "Cheese Bacon Salada",
       "desc": "",
       "preco": 31.9,
       "foto": null
      },
      {
       "nome": "Cheese Burguer",
       "desc": "",
       "preco": 24.9,
       "foto": null
      },
      {
       "nome": "Cheese Frango",
       "desc": "",
       "preco": 27.9,
       "foto": null
      },
      {
       "nome": "Cheese Frango Salada com Milho",
       "desc": "",
       "preco": 31.9,
       "foto": null
      },
      {
       "nome": "Cheese Tudo",
       "desc": "",
       "preco": 36.9,
       "foto": null
      },
      {
       "nome": "Cheese Frango Tudo",
       "desc": "",
       "preco": 36.9,
       "foto": null
      }
     ]
    }
   ]
  },
  {
   "id": "sobremesas",
   "nome": "Sobremesas",
   "layout": "list",
   "grupos": [
    {
     "titulo": "Sobremesas",
     "itens": [
      {
       "nome": "Sorvete com Figo e Creme de Leite",
       "desc": "",
       "preco": 22.9,
       "foto": null
      },
      {
       "nome": "Sorvete com Abacaxi e Creme de Leite",
       "desc": "",
       "preco": 19.9,
       "foto": null
      },
      {
       "nome": "Sorvete com Pêssego e Creme de Leite",
       "desc": "",
       "preco": 19.9,
       "foto": null
      },
      {
       "nome": "Café Expresso",
       "desc": "",
       "preco": 6.9,
       "foto": null
      }
     ]
    },
    {
     "titulo": "Sorvetes",
     "itens": [
      {
       "nome": "Taça Simples",
       "desc": "",
       "preco": 16.9,
       "foto": null
      },
      {
       "nome": "½ Taça Simples",
       "desc": "",
       "preco": 10.9,
       "foto": null
      },
      {
       "nome": "Colegial",
       "desc": "",
       "preco": 19.9,
       "foto": null
      },
      {
       "nome": "Sundae",
       "desc": "",
       "preco": 21.9,
       "foto": null
      },
      {
       "nome": "Banana Split",
       "desc": "",
       "preco": 26.9,
       "foto": null
      },
      {
       "nome": "Milk Shake",
       "desc": "",
       "preco": 22.9,
       "foto": null
      },
      {
       "nome": "Vaca Preta",
       "desc": "",
       "preco": 18.9,
       "foto": null
      }
     ]
    }
   ]
  },
  {
   "id": "bebidas",
   "nome": "Bebidas",
   "layout": "list",
   "grupos": [
    {
     "titulo": "Chopp e cervejas",
     "itens": [
      {
       "nome": "Chopp",
       "desc": "250 ml",
       "preco": 11.9,
       "foto": null
      },
      {
       "nome": "Cervejas",
       "desc": "Brahma, Skol e Antarctica Original, Stella Artois e Heineken",
       "preco": 14.9,
       "foto": null
      },
      {
       "nome": "Império",
       "desc": "",
       "preco": 13.9,
       "foto": null
      },
      {
       "nome": "Brahma Zero",
       "desc": "Lata",
       "preco": 8.9,
       "foto": null
      },
      {
       "nome": "Malzbier",
       "desc": "Long neck",
       "preco": 10.9,
       "foto": null
      }
     ]
    },
    {
     "titulo": "Sem álcool",
     "itens": [
      {
       "nome": "Água Mineral",
       "desc": "",
       "preco": 5.9,
       "foto": null
      },
      {
       "nome": "Refrigerantes",
       "desc": "290 ml",
       "preco": 7.9,
       "foto": null
      },
      {
       "nome": "Refrigerante",
       "desc": "Lata",
       "preco": 7.5,
       "foto": null
      },
      {
       "nome": "Sucos",
       "desc": "Laranja, abacaxi, caju, goiaba, limão, acerola, maracujá e morango · 250 ml",
       "preco": 11.9,
       "foto": null
      },
      {
       "nome": "Sucos com Leite",
       "desc": "",
       "preco": 13.9,
       "foto": null
      },
      {
       "nome": "H2O e Limoneto",
       "desc": "",
       "preco": 9.9,
       "foto": null
      },
      {
       "nome": "Red Bull",
       "desc": "",
       "preco": 16.9,
       "foto": null
      }
     ]
    },
    {
     "titulo": "Destilados e drinks",
     "itens": [
      {
       "nome": "Caipirinha de Pinga",
       "desc": "25 ml",
       "preco": 16.9,
       "foto": null
      },
      {
       "nome": "Caipirinha de Vodka",
       "desc": "250 ml",
       "preco": 22.9,
       "foto": null
      },
      {
       "nome": "Campari",
       "desc": "",
       "preco": 14.9,
       "foto": null
      },
      {
       "nome": "Martini",
       "desc": "",
       "preco": 14.9,
       "foto": null
      },
      {
       "nome": "Menta",
       "desc": "",
       "preco": 9.9,
       "foto": null
      },
      {
       "nome": "Vodka Orloff ou Smirnoff",
       "desc": "",
       "preco": 14.9,
       "foto": null
      },
      {
       "nome": "Cuba Libre",
       "desc": "",
       "preco": 19.9,
       "foto": null
      },
      {
       "nome": "Hi-Fi",
       "desc": "",
       "preco": 19.9,
       "foto": null
      },
      {
       "nome": "Gin Seagers",
       "desc": "",
       "preco": 15.9,
       "foto": null
      },
      {
       "nome": "Gin Tônica",
       "desc": "",
       "preco": 26.9,
       "foto": null
      },
      {
       "nome": "Conhaque Presidente ou Dreher",
       "desc": "",
       "preco": 8.9,
       "foto": null
      },
      {
       "nome": "Conhaque Domecq",
       "desc": "",
       "preco": 12.9,
       "foto": null
      },
      {
       "nome": "Tequila José Cuervo",
       "desc": "",
       "preco": 18.9,
       "foto": null
      },
      {
       "nome": "Steinhäger",
       "desc": "",
       "preco": 9.9,
       "foto": null
      },
      {
       "nome": "Smirnoff Ice",
       "desc": "",
       "preco": 14.9,
       "foto": null
      },
      {
       "nome": "Whisky White Horse (Cavalo Branco)",
       "desc": "",
       "preco": 19.9,
       "foto": null
      },
      {
       "nome": "Whisky Chivas, Black Label ou Old Parr",
       "desc": "",
       "preco": 34.9,
       "foto": null
      },
      {
       "nome": "Whisky Red",
       "desc": "",
       "preco": 24.9,
       "foto": null
      },
      {
       "nome": "Licor de Amarula",
       "desc": "",
       "preco": 19.9,
       "foto": null
      },
      {
       "nome": "Licor Cointreau",
       "desc": "",
       "preco": 24.9,
       "foto": null
      }
     ]
    },
    {
     "titulo": "Vinhos nacionais e importados",
     "itens": [
      {
       "nome": "Jarra",
       "desc": "600 ml",
       "preco": 39.9,
       "foto": null
      },
      {
       "nome": "Taça",
       "desc": "250 ml",
       "preco": 19.9,
       "foto": null
      },
      {
       "nome": "Classic Tinto Suave",
       "desc": "750 ml",
       "preco": 49.9,
       "foto": null
      },
      {
       "nome": "St. James Tinto Suave",
       "desc": "750 ml",
       "preco": 54.9,
       "foto": null
      },
      {
       "nome": "Santa Helena",
       "desc": "Chile · Tinto seco · 750 ml",
       "preco": 79.9,
       "foto": null
      },
      {
       "nome": "Cella Itália",
       "desc": "Branco e tinto · 750 ml",
       "preco": 69.9,
       "foto": null
      },
      {
       "nome": "Miolo",
       "desc": "Tinto seco · 750 ml",
       "preco": 99.9,
       "foto": null
      },
      {
       "nome": "Casillero del Diablo",
       "desc": "750 ml",
       "preco": 119.9,
       "foto": null
      },
      {
       "nome": "Concha y Toro",
       "desc": "Tinto · 750 ml",
       "preco": 89.9,
       "foto": null
      }
     ]
    }
   ]
  },
  {
   "id": "coqueteis",
   "nome": "Coquetéis",
   "layout": "cards",
   "grupos": [
    {
     "titulo": "",
     "itens": [
      {
       "nome": "Batidas Cremosas",
       "desc": "Sorvete, leite condensado com champagne ou vodka",
       "preco": 24.9,
       "foto": "drink-1"
      },
      {
       "nome": "Nº 1",
       "desc": "Vodka ou Martini, sorvete de morango e creme de leite",
       "preco": 26.9,
       "foto": "drink-3"
      },
      {
       "nome": "Nº 1",
       "desc": "Vodka ou champagne, licor de cacau, canela em pó e creme de leite",
       "preco": 26.9,
       "foto": "drink-2"
      }
     ]
    }
   ]
  }
 ],
 "galeria": [
  {
   "foto": "hero",
   "legenda": "Pizzas",
   "classe": "wide"
  },
  {
   "foto": "pizza-3",
   "legenda": "Rodízio",
   "classe": "tall"
  },
  {
   "foto": "parmegiana",
   "legenda": "Pratos executivos"
  },
  {
   "foto": "kitkat",
   "legenda": "Sobremesas"
  },
  {
   "foto": "ambiente",
   "legenda": "Ambiente",
   "classe": "wide"
  },
  {
   "foto": "drinks-bar",
   "legenda": "Coquetéis"
  },
  {
   "foto": "calabresa",
   "legenda": "Pizzas"
  }
 ]
};
