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
  "precoRodizio": "",
  "promocoes": [],
  "destaques": ["calabresa", "portuguesa", "quatro-queijos", "rucula", "tomate-seco", "kitkat"]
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
       "preco": null,
       "foto": null
      },
      {
       "nome": "Aliche",
       "desc": "Mussarela, aliche e azeitonas",
       "preco": null,
       "foto": null
      },
      {
       "nome": "Atum",
       "desc": "Atum, mussarela e azeitonas",
       "preco": null,
       "foto": null
      },
      {
       "nome": "Brócolis",
       "desc": "Brócolis, tomates secos, alho frito e azeitonas",
       "preco": null,
       "foto": null
      },
      {
       "nome": "Bacalhau",
       "desc": "Bacalhau desfiado ao molho, mussarela e azeitonas",
       "preco": null,
       "foto": null
      },
      {
       "nome": "Baiana",
       "desc": "Mussarela, calabresa moída, cebola e azeitonas",
       "preco": null,
       "foto": null
      },
      {
       "nome": "CatuFrango",
       "desc": "Peito de frango desfiado, catupiry, mussarela e azeitonas",
       "preco": null,
       "foto": null
      },
      {
       "nome": "CatuFramilho",
       "desc": "Peito de frango desfiado, catupiry, milho, mussarela e azeitonas",
       "preco": null,
       "foto": null
      },
      {
       "nome": "CatuFrango c/ Palmito",
       "desc": "Peito de frango desfiado, catupiry, palmito, mussarela e azeitonas",
       "preco": null,
       "foto": null
      },
      {
       "nome": "Calabresa",
       "desc": "Mussarela, calabresa e azeitonas",
       "preco": null,
       "foto": "calabresa"
      },
      {
       "nome": "CatuCalabresa",
       "desc": "Catupiry, mussarela, calabresa e azeitonas",
       "preco": null,
       "foto": null
      },
      {
       "nome": "CatuBaiana",
       "desc": "Catupiry, mussarela, calabresa moída, cebola e azeitonas",
       "preco": null,
       "foto": null
      },
      {
       "nome": "Camarão",
       "desc": "Camarão ao molho, mussarela e azeitonas",
       "preco": null,
       "foto": null
      },
      {
       "nome": "CatuBacalhau",
       "desc": "Catupiry, bacalhau desfiado ao molho, mussarela e azeitonas",
       "preco": null,
       "foto": null
      },
      {
       "nome": "CatuCamarão",
       "desc": "Catupiry, camarão ao molho, mussarela e azeitonas",
       "preco": null,
       "foto": null
      },
      {
       "nome": "Catupiry",
       "desc": "Molho de tomate, catupiry, mussarela e azeitonas",
       "preco": null,
       "foto": "catupiry"
      },
      {
       "nome": "Carne Seca",
       "desc": "Catupiry, carne seca desfiada, cebola, mussarela e azeitonas",
       "preco": null,
       "foto": null
      },
      {
       "nome": "CatuLombo",
       "desc": "Catupiry, lombo canadense, cebola, mussarela e azeitonas",
       "preco": null,
       "foto": null
      },
      {
       "nome": "Champignon",
       "desc": "Champignon, mussarela, tomate picado, cebola e azeitonas",
       "preco": null,
       "foto": null
      },
      {
       "nome": "CatuChampignon",
       "desc": "Catupiry, champignon, mussarela, tomate, cebola e azeitonas",
       "preco": null,
       "foto": null
      },
      {
       "nome": "CatuAtum",
       "desc": "Atum, catupiry, mussarela e azeitonas",
       "preco": null,
       "foto": null
      },
      {
       "nome": "Escarola",
       "desc": "Escarola refogada, aliche, mussarela e azeitonas",
       "preco": null,
       "foto": null
      },
      {
       "nome": "Espanhola",
       "desc": "Palmito, bacon, mussarela e azeitonas",
       "preco": null,
       "foto": null
      },
      {
       "nome": "Frango",
       "desc": "Peito de frango desfiado, mussarela e azeitonas",
       "preco": null,
       "foto": null
      },
      {
       "nome": "Frango com Milho",
       "desc": "Peito de frango desfiado, milho, mussarela e azeitonas",
       "preco": null,
       "foto": null
      },
      {
       "nome": "Filé Mignon",
       "desc": "Filé em tiras, mussarela e azeitonas",
       "preco": null,
       "foto": null
      },
      {
       "nome": "Lombo",
       "desc": "Mussarela, lombo canadense, cebola e azeitonas",
       "preco": null,
       "foto": null
      },
      {
       "nome": "Marguerita",
       "desc": "Mussarela, tomate picado, manjericão e azeitonas",
       "preco": null,
       "foto": "marguerita"
      },
      {
       "nome": "Mussarela",
       "desc": "Mussarela, tomates em rodelas e azeitonas",
       "preco": null,
       "foto": "mussarela"
      },
      {
       "nome": "Milho Verde",
       "desc": "Mussarela, milho verde e azeitonas",
       "preco": null,
       "foto": null
      },
      {
       "nome": "Pernil (Porco)",
       "desc": "Pernil defumado, cebola, azeitonas e mussarela",
       "preco": null,
       "foto": null
      },
      {
       "nome": "Portuguesa à Moda",
       "desc": "Mussarela, presunto, calabresa, ervilha, ovos, cebola, bacon e azeitonas",
       "preco": null,
       "foto": "portuguesa"
      },
      {
       "nome": "Pizza Nº 1",
       "desc": "Mussarela, tomate, calabresa, salame, creme de leite e azeitonas",
       "preco": null,
       "foto": null
      },
      {
       "nome": "Pepperoni",
       "desc": "Mussarela, pepperoni e azeitonas",
       "preco": null,
       "foto": null
      },
      {
       "nome": "Palmito",
       "desc": "Palmito, mussarela e azeitonas",
       "preco": null,
       "foto": null
      },
      {
       "nome": "Palmito c/ Molho Rosé",
       "desc": "Palmito, mussarela, azeitonas e molho rosé",
       "preco": null,
       "foto": null
      },
      {
       "nome": "CatuPalmito",
       "desc": "Catupiry, palmito, mussarela e azeitonas",
       "preco": null,
       "foto": null
      },
      {
       "nome": "Romana",
       "desc": "Mussarela, aliche, cebola, tomate e azeitonas",
       "preco": null,
       "foto": null
      },
      {
       "nome": "Rúcula",
       "desc": "Mussarela de búfala, tomate seco, rúcula e azeitonas",
       "preco": null,
       "foto": "rucula"
      },
      {
       "nome": "Strogonoff",
       "desc": "Filé em pedaços ao molho com champignon",
       "preco": null,
       "foto": null
      },
      {
       "nome": "Tomate Seco",
       "desc": "Mussarela, tomate seco, ervas finas e azeitonas",
       "preco": null,
       "foto": "tomate-seco"
      },
      {
       "nome": "4 Queijos",
       "desc": "Catupiry, parmesão, provolone, mussarela e azeitonas",
       "preco": null,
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
       "preco": null,
       "foto": null
      },
      {
       "nome": "Catu Califórnia",
       "desc": "Mussarela, catupiry, figo, pêssego, abacaxi e cereja",
       "preco": null,
       "foto": null
      },
      {
       "nome": "Banana",
       "desc": "Mussarela, banana, açúcar e canela",
       "preco": null,
       "foto": null
      },
      {
       "nome": "Romeu e Julieta",
       "desc": "Mussarela e goiabada",
       "preco": null,
       "foto": null
      },
      {
       "nome": "Chocolate",
       "desc": "Chocolate e cereja",
       "preco": null,
       "foto": null
      },
      {
       "nome": "Kit Kat",
       "desc": "Nutella com 1 Kit Kat por cima de cada pedaço",
       "preco": null,
       "foto": "kitkat"
      },
      {
       "nome": "Ferrero Rocher",
       "desc": "Nutella, castanha de caju e ½ Ferrero em cima de cada pedaço",
       "preco": null,
       "foto": null
      },
      {
       "nome": "Sonho de Valsa",
       "desc": "Chocolate branco com Sonho de Valsa picado, ½ Sonho de Valsa em cima de cada pedaço e um fio de cobertura de chocolate",
       "preco": null,
       "foto": null
      },
      {
       "nome": "Sorvete",
       "desc": "Nutella com 1 bola de sorvete de creme e uma casquinha por pedaço de pizza",
       "preco": null,
       "foto": "sorvete"
      },
      {
       "nome": "Leite Ninho",
       "desc": "Nutella com leite Ninho polvilhado por cima e 1 fatia de morango por pedaço",
       "preco": null,
       "foto": null
      },
      {
       "nome": "Brigadeiro",
       "desc": "Chocolate e cereja",
       "preco": null,
       "foto": null
      },
      {
       "nome": "Confete",
       "desc": "Chocolate e confete",
       "preco": null,
       "foto": null
      },
      {
       "nome": "Nutella",
       "desc": "Nutella e castanha de caju por cima",
       "preco": null,
       "foto": "nutella"
      },
      {
       "nome": "Açaí",
       "desc": "Nutella com 1 bola de açaí por pedaço, castanha de caju, leite Ninho polvilhado por cima e morango",
       "preco": null,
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
       "preco": null,
       "foto": "parmegiana"
      },
      {
       "nome": "Filé ao Molho Madeira",
       "desc": "Com purê e arroz",
       "preco": null,
       "foto": null
      },
      {
       "nome": "Filé Grelhado",
       "desc": "Com legumes e arroz",
       "preco": null,
       "foto": null
      },
      {
       "nome": "Filé Grelhado",
       "desc": "Com fritas",
       "preco": null,
       "foto": null
      },
      {
       "nome": "Filé Barretos Grelhado",
       "desc": "Com presunto, palmito, batata cozida, ervilhas, ovo e bacon, com arroz",
       "preco": null,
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
       "preco": null,
       "foto": null
      },
      {
       "nome": "Filé de Frango à Carioca",
       "desc": "À milanesa com molho de tomate coberto com queijo, presunto, palmito, purê e banana à milanesa",
       "preco": null,
       "foto": null
      },
      {
       "nome": "Supremo de Frango",
       "desc": "À milanesa com legumes, suflê de milho e purê",
       "preco": null,
       "foto": null
      },
      {
       "nome": "Frango à Sidnei",
       "desc": "À milanesa com legumes, creme de leite, purê e fritas",
       "preco": null,
       "foto": null
      },
      {
       "nome": "Filé de Frango Grelhado com Bacon",
       "desc": "",
       "preco": null,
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
       "preco": null,
       "foto": null
      },
      {
       "nome": "Filé à Moda da Casa",
       "desc": "À milanesa com molho de tomate, presunto, ervilha, queijo, legumes, banana à milanesa, purê e fritas",
       "preco": null,
       "foto": null
      },
      {
       "nome": "Filé à Carioca",
       "desc": "À milanesa com molho, queijo, palmito, presunto, ervilha, banana e purê",
       "preco": null,
       "foto": null
      },
      {
       "nome": "Filé à Barretos",
       "desc": "Grelhado com presunto, palmito, batata cozida, ervilha, ovo e bacon",
       "preco": null,
       "foto": "barretos"
      },
      {
       "nome": "Filé ao Molho Madeira",
       "desc": "Grelhado com molho madeira com champignon e purê",
       "preco": null,
       "foto": null
      },
      {
       "nome": "Filé à Cubana",
       "desc": "À milanesa com legumes, ovo, fritas, figo e pêssego",
       "preco": null,
       "foto": null
      },
      {
       "nome": "Filé com Palmito",
       "desc": "Grelhado com palmito na manteiga",
       "preco": null,
       "foto": null
      },
      {
       "nome": "Filé com Brócolis",
       "desc": "Grelhado com brócolis e alho",
       "preco": null,
       "foto": null
      },
      {
       "nome": "Filé à Hollywood",
       "desc": "À milanesa, enrolado com presunto e queijo, legumes, frutas, catupiry e purê",
       "preco": null,
       "foto": null
      },
      {
       "nome": "Filé à Rio Grande",
       "desc": "Grelhado com fritas, farofa e banana à milanesa",
       "preco": null,
       "foto": null
      },
      {
       "nome": "Filé com Fritas",
       "desc": "Grelhado",
       "preco": null,
       "foto": null
      },
      {
       "nome": "Filé Medalhão",
       "desc": "Filé enrolado com bacon, molho madeira, champignon e purê",
       "preco": null,
       "foto": null
      },
      {
       "nome": "Filé à Cavalo Acebolado",
       "desc": "Grelhado com ovo e cebola",
       "preco": null,
       "foto": null
      },
      {
       "nome": "Filé à Parmegiana",
       "desc": "À milanesa com queijo, molho de tomate e purê",
       "preco": null,
       "foto": "parmegiana"
      },
      {
       "nome": "À Milanesa",
       "desc": "À milanesa com fritas",
       "preco": null,
       "foto": null
      },
      {
       "nome": "Filé Alho e Óleo",
       "desc": "Grelhado",
       "preco": null,
       "foto": null
      },
      {
       "nome": "Strogonoff c/ Fritas",
       "desc": "Pedaços de filé ao molho e champignon, acompanhado de fritas",
       "preco": null,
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
       "preco": null,
       "foto": null
      },
      {
       "nome": "Strogonoff de Frango",
       "desc": "Arroz ao molho de tomate com frango em cubos",
       "preco": null,
       "foto": null
      },
      {
       "nome": "Canja de Frango",
       "desc": "Com frango desfiado e arroz",
       "preco": null,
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
       "preco": null,
       "foto": null
      },
      {
       "nome": "Espaguete Alho e Óleo",
       "desc": "Com molho de tomate e carne moída",
       "preco": null,
       "foto": null
      },
      {
       "nome": "Espaguete Bolonhesa",
       "desc": "",
       "preco": null,
       "foto": null
      },
      {
       "nome": "Lasanha ao Molho Branco",
       "desc": "Com presunto",
       "preco": null,
       "foto": null
      },
      {
       "nome": "Lasanha à Bolonhesa",
       "desc": "Com molho de tomate e carne moída",
       "preco": null,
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
       "preco": null,
       "foto": null
      },
      {
       "nome": "Palmito e Azeitona",
       "desc": "",
       "preco": null,
       "foto": null
      },
      {
       "nome": "Alface, Tomate, Cebola e Azeitona",
       "desc": "",
       "preco": null,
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
       "preco": null,
       "foto": null
      },
      {
       "nome": "Salame",
       "desc": "",
       "preco": null,
       "foto": null
      },
      {
       "nome": "Calabresa Acebolada",
       "desc": "",
       "preco": null,
       "foto": null
      },
      {
       "nome": "Filé Aperitivo Acebolado",
       "desc": "",
       "preco": null,
       "foto": null
      },
      {
       "nome": "Frango a Passarinho c/ Bacon e Polenta Frita",
       "desc": "",
       "preco": null,
       "foto": "porcoes"
      },
      {
       "nome": "Fritas",
       "desc": "",
       "preco": null,
       "foto": null
      },
      {
       "nome": "Arroz Branco",
       "desc": "",
       "preco": null,
       "foto": null
      },
      {
       "nome": "Arroz com Milho",
       "desc": "",
       "preco": null,
       "foto": null
      },
      {
       "nome": "Arroz à Grega",
       "desc": "",
       "preco": null,
       "foto": null
      },
      {
       "nome": "Torrada com Provolone e Alho",
       "desc": "",
       "preco": null,
       "foto": null
      },
      {
       "nome": "Carne de Sol",
       "desc": "Com torradas na manteiga",
       "preco": null,
       "foto": null
      },
      {
       "nome": "Carpaccio",
       "desc": "Fatias finas de carne, com molho de mostarda, alcaparra e parmesão",
       "preco": null,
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
       "preco": null,
       "foto": null
      },
      {
       "nome": "Americano no Prato",
       "desc": "",
       "preco": null,
       "foto": null
      },
      {
       "nome": "Marta Rocha",
       "desc": "",
       "preco": null,
       "foto": null
      },
      {
       "nome": "Cheese Salada",
       "desc": "",
       "preco": null,
       "foto": null
      },
      {
       "nome": "Cheese Bacon",
       "desc": "",
       "preco": null,
       "foto": null
      },
      {
       "nome": "Cheese Bacon Salada",
       "desc": "",
       "preco": null,
       "foto": null
      },
      {
       "nome": "Cheese Burguer",
       "desc": "",
       "preco": null,
       "foto": null
      },
      {
       "nome": "Cheese Frango",
       "desc": "",
       "preco": null,
       "foto": null
      },
      {
       "nome": "Cheese Frango Salada com Milho",
       "desc": "",
       "preco": null,
       "foto": null
      },
      {
       "nome": "Cheese Tudo",
       "desc": "",
       "preco": null,
       "foto": null
      },
      {
       "nome": "Cheese Frango Tudo",
       "desc": "",
       "preco": null,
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
       "preco": null,
       "foto": null
      },
      {
       "nome": "Sorvete com Abacaxi e Creme de Leite",
       "desc": "",
       "preco": null,
       "foto": null
      },
      {
       "nome": "Sorvete com Pêssego e Creme de Leite",
       "desc": "",
       "preco": null,
       "foto": null
      },
      {
       "nome": "Café Expresso",
       "desc": "",
       "preco": null,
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
       "preco": null,
       "foto": null
      },
      {
       "nome": "½ Taça Simples",
       "desc": "",
       "preco": null,
       "foto": null
      },
      {
       "nome": "Colegial",
       "desc": "",
       "preco": null,
       "foto": null
      },
      {
       "nome": "Sundae",
       "desc": "",
       "preco": null,
       "foto": null
      },
      {
       "nome": "Banana Split",
       "desc": "",
       "preco": null,
       "foto": null
      },
      {
       "nome": "Milk Shake",
       "desc": "",
       "preco": null,
       "foto": null
      },
      {
       "nome": "Vaca Preta",
       "desc": "",
       "preco": null,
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
       "preco": null,
       "foto": null
      },
      {
       "nome": "Cervejas",
       "desc": "Brahma, Skol e Antarctica Original, Stella Artois e Heineken",
       "preco": null,
       "foto": null
      },
      {
       "nome": "Império",
       "desc": "",
       "preco": null,
       "foto": null
      },
      {
       "nome": "Brahma Zero",
       "desc": "Lata",
       "preco": null,
       "foto": null
      },
      {
       "nome": "Malzbier",
       "desc": "Long neck",
       "preco": null,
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
       "preco": null,
       "foto": null
      },
      {
       "nome": "Refrigerantes",
       "desc": "290 ml",
       "preco": null,
       "foto": null
      },
      {
       "nome": "Refrigerante",
       "desc": "Lata",
       "preco": null,
       "foto": null
      },
      {
       "nome": "Sucos",
       "desc": "Laranja, abacaxi, caju, goiaba, limão, acerola, maracujá e morango · 250 ml",
       "preco": null,
       "foto": null
      },
      {
       "nome": "Sucos com Leite",
       "desc": "",
       "preco": null,
       "foto": null
      },
      {
       "nome": "H2O e Limoneto",
       "desc": "",
       "preco": null,
       "foto": null
      },
      {
       "nome": "Red Bull",
       "desc": "",
       "preco": null,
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
       "preco": null,
       "foto": null
      },
      {
       "nome": "Caipirinha de Vodka",
       "desc": "250 ml",
       "preco": null,
       "foto": null
      },
      {
       "nome": "Campari",
       "desc": "",
       "preco": null,
       "foto": null
      },
      {
       "nome": "Martini",
       "desc": "",
       "preco": null,
       "foto": null
      },
      {
       "nome": "Menta",
       "desc": "",
       "preco": null,
       "foto": null
      },
      {
       "nome": "Vodka Orloff ou Smirnoff",
       "desc": "",
       "preco": null,
       "foto": null
      },
      {
       "nome": "Cuba Libre",
       "desc": "",
       "preco": null,
       "foto": null
      },
      {
       "nome": "Hi-Fi",
       "desc": "",
       "preco": null,
       "foto": null
      },
      {
       "nome": "Gin Seagers",
       "desc": "",
       "preco": null,
       "foto": null
      },
      {
       "nome": "Gin Tônica",
       "desc": "",
       "preco": null,
       "foto": null
      },
      {
       "nome": "Conhaque Presidente ou Dreher",
       "desc": "",
       "preco": null,
       "foto": null
      },
      {
       "nome": "Conhaque Domecq",
       "desc": "",
       "preco": null,
       "foto": null
      },
      {
       "nome": "Tequila José Cuervo",
       "desc": "",
       "preco": null,
       "foto": null
      },
      {
       "nome": "Steinhäger",
       "desc": "",
       "preco": null,
       "foto": null
      },
      {
       "nome": "Smirnoff Ice",
       "desc": "",
       "preco": null,
       "foto": null
      },
      {
       "nome": "Whisky White Horse (Cavalo Branco)",
       "desc": "",
       "preco": null,
       "foto": null
      },
      {
       "nome": "Whisky Chivas, Black Label ou Old Parr",
       "desc": "",
       "preco": null,
       "foto": null
      },
      {
       "nome": "Whisky Red",
       "desc": "",
       "preco": null,
       "foto": null
      },
      {
       "nome": "Licor de Amarula",
       "desc": "",
       "preco": null,
       "foto": null
      },
      {
       "nome": "Licor Cointreau",
       "desc": "",
       "preco": null,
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
       "preco": null,
       "foto": null
      },
      {
       "nome": "Taça",
       "desc": "250 ml",
       "preco": null,
       "foto": null
      },
      {
       "nome": "Classic Tinto Suave",
       "desc": "750 ml",
       "preco": null,
       "foto": null
      },
      {
       "nome": "St. James Tinto Suave",
       "desc": "750 ml",
       "preco": null,
       "foto": null
      },
      {
       "nome": "Santa Helena",
       "desc": "Chile · Tinto seco · 750 ml",
       "preco": null,
       "foto": null
      },
      {
       "nome": "Cella Itália",
       "desc": "Branco e tinto · 750 ml",
       "preco": null,
       "foto": null
      },
      {
       "nome": "Miolo",
       "desc": "Tinto seco · 750 ml",
       "preco": null,
       "foto": null
      },
      {
       "nome": "Casillero del Diablo",
       "desc": "750 ml",
       "preco": null,
       "foto": null
      },
      {
       "nome": "Concha y Toro",
       "desc": "Tinto · 750 ml",
       "preco": null,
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
       "preco": null,
       "foto": "drink-1"
      },
      {
       "nome": "Nº 1",
       "desc": "Vodka ou Martini, sorvete de morango e creme de leite",
       "preco": null,
       "foto": "drink-3"
      },
      {
       "nome": "Nº 1",
       "desc": "Vodka ou champagne, licor de cacau, canela em pó e creme de leite",
       "preco": null,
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
