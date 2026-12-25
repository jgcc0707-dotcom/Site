/* ==========================================================================
   FREDERIK ICED COFFEE — dados do cardápio
   Transcrito das fotos do cardápio impresso. Preços conferidos item a item.
   Para alterar preços, nomes ou descrições, edite somente este arquivo.
   p: preço em reais (número) · null = "consulte no balcão"
   desde: true = "a partir de"
   ========================================================================== */

const CONFIG = {
  marca: 'Frederik Iced Coffee',
  assinatura: 'Uma experiência além do café.',
  whatsapp: '558195331875',
  whatsappTexto: '(81) 9533-1875',
  // WhatsApp Business: todos os dias, das 07:00 às 23:00
  horario: { dias: [0,1,2,3,4,5,6], abre: [7,0], fecha: [23,0] },
  horarioTexto: 'Todos os dias · 07h às 23h',
  previa: true, // mostra o aviso de prévia até o estabelecimento aprovar
  // Pedidos: sem entrega. O pedido chega no WhatsApp do balcão para preparo e retirada.
  entrega: false
};

const CATS = [
  {
    id: 'frappuccinos', nome: 'Frappuccinos', sub: 'Shakes', vol: '450 ml', nota: 'Com café ou sem café',
    opcoes: ['Com café', 'Sem café'],
    intro: 'Um clássico das cafeterias thailandesas que você vai amar! Base de latte thailandesa gelada e café especial da casa: uma explosão de sabor.',
    itens: [
      { n: 'Frapê Chocolate Alpino Suíço', d: 'Base thailandesa gelada, café especial, finalizado com chantilly e chocolate alpino suíço.', p: 25.90 },
      { n: 'Frapê Napolitano',             d: 'Base thailandesa gelada, café especial, morango, ganache de chocolate, finalizado com chantilly.', p: 25.90 },
      { n: 'Frapê Ovo Maltine',            d: 'Base thailandesa gelada, café especial, finalizado com chantilly e Ovo Maltine.', p: 26.90 },
      { n: 'Frapê Capuccino',              d: 'Base thailandesa gelada, café especial, finalizado com chantilly e canela.', p: 25.90 },
      { n: 'Frapê Chocolate',              d: 'Base thailandesa gelada, café especial, finalizada com chantilly e gotas de chocolate.', p: 25.90 },
      { n: 'Frapê Caramelo Salgado',       d: 'Base thailandesa gelada, café especial, finalizado com chantilly e caramelo.', p: 26.90 },
      { n: 'Frapê Banoffe',                d: 'Base thailandesa gelada, café especial, finalizado com chantilly, canela, banana e doce de leite.', p: 26.90 },
      { n: 'Frapê Oreo',                   d: 'Base thailandesa gelada, café especial, finalizada com chantilly, calda de chocolate e Oreo.', p: 25.90 },
      { n: 'Frapê Oreo com Menta',         d: 'Base thailandesa gelada, café especial, finalizado com chantilly, Oreo e menta.', p: 26.90 },
      { n: 'Frapê Pistache',               d: 'Base thailandesa gelada, café especial, finalizada com chantilly e pistache.', p: 28.90 },
      { n: 'Frapê Paçoca',                 d: 'Base thailandesa gelada, café especial, finalizada com chantilly e paçoca.', p: 25.90 }
    ]
  },
  {id: 'iced', nome: 'Iced Coffee', sub: 'Artesanal', vol: '450 ml',
    itens: [
      { n: 'Iced Coffee Latte',               d: 'Café especial, leite cremoso e gelo.', p: 18.90 },
      { n: 'Iced Coffee Latte Vanilla',       d: 'Café especial, leite cremoso, extrato de vanila, lacreme e gelo.', p: 20.90 },
      { n: 'Iced Coffee Latte Alpino Suíço',  d: 'Café especial, leite cremoso, chocolate alpino suíço, ganache base, lacreme e gelo.', p: 20.90 },
      { n: 'Iced Coffee Avelã',               d: 'Café especial, leite cremoso, avelã, chocolate meio amargo, lacreme e gelo.', p: 20.90 },
      { n: 'Iced Coffee Ovo Maltine',         d: 'Café especial, leite cremoso, Ovomaltine, ganache base, lacreme e gelo.', p: 20.90 },
      { n: 'Iced Coffee Banoffe',             d: 'Café especial, leite cremoso, canela, doce de leite, xarope de banana, lacreme e gelo.', p: 20.90 },
      { n: 'Iced Coffee Caramelo Salgado',    d: 'Café especial, leite cremoso, caramelo salgado, lacreme e gelo.', p: 20.90 },
      { n: 'Iced Coffee Mocha',               d: 'Café especial, leite cremoso, chocolate meio amargo, granulado de chocolate, lacreme e gelo.', p: 20.90 },
      { n: 'Iced Coffee Nesquik',             d: 'Café especial, leite cremoso, Nesquik, lacreme e gelo.', p: 20.90 },
      { n: 'Iced Coffee Pistache',            d: 'Café especial, leite cremoso e pistache.', p: 22.90 },
      { n: 'Citros Coffee',                   d: 'Café especial com tangerina, limão siciliano e água com gás, toque de espuma de gengibre.', p: 21.90 },
      { n: 'Iced Tanjal Coffee',              d: 'Café especial, suco de laranja natural, espuma de gengibre.', p: 20.90 }
    ]
  },
  {id: 'thailand', nome: 'Bebida Thailand', vol: '450 ml',
    itens: [
      { n: 'Lemonade Thailand',  d: 'Bebida refrescante com sorvete de coco, sumo de limão e leite cremoso, toque de raspas de coco.', p: 20.90 },
      { n: 'ChocoMint',          d: 'Bebida refrescante com xarope de menta, leite cremoso e chocolate meio amargo.', p: 20.90 },
      { n: 'Red Cream',          d: 'Um delicioso drink com frutas vermelhas, leite cremoso, xarope de morango e sorvete de creme.', p: 21.90 },
      { n: 'Iced Matcha Latte',  d: 'Um sabor incomparável de matcha, leite cremoso e um toque de baunilha.', p: 19.90 },
      { n: 'Iced Red Fruits',    d: 'Bebida thailandesa gelada, frutas vermelhas artesanal, calda de morango e ganache de chocolate.', p: 23.90, casa: 'Queridinha da casa' }
    ]
  },
  {id: 'coldbrew', nome: 'Cold Brew', vol: '450 ml',
    itens: [
      { n: 'Cold Mango',            d: 'Cold brew, água com gás, cordial de manga e morango e gelo.', p: 21.00 },
      { n: 'Cold Brew',             d: 'Cold brew, gelo e rodelas de limão.', p: 18.00 },
      { n: 'Cold Frederik Passion', d: 'Cold brew, cordial de maracujá, gelo e espuma de gengibre.', p: 21.00 },
      { n: 'Cold Citros',           d: 'Cold brew, gelo, xarope de limão siciliano e água com gás.', p: 20.00 },
      { n: 'Cold Brew Americano',   d: 'Cold brew, água com gás, mel de abelha, xarope de limão siciliano e espuma de gengibre.', p: 21.00 }
    ]
  },
  {id: 'quentes', nome: 'Cafés Quentes',
    itens: [
      { n: 'Latte',                 d: 'Expresso e leite vaporizado.', p: 15.90 },
      { n: 'Capuccino',             d: 'Expresso, leite vaporizado, cacau e canela.', p: 16.90 },
      { n: 'Expresso Black',        d: 'Uma dose de café especial.', p: 9.90 },
      { n: 'Expresso Doppio',       d: 'Duas doses de café especial.', p: 14.00 },
      { n: 'Capuccino Ovomaltine',  d: 'Café especial, leite vaporizado e Ovomaltine.', p: 17.90 },
      { n: 'Mocha Frederik',        d: 'Café especial, leite vaporizado e chocolate meio amargo.', p: 17.90 },
      { n: 'Capuccino Banoffe',     d: 'Café especial, leite vaporizado, xarope de banana, doce de leite e canela com açúcar.', p: 17.90 },
      { n: 'Capuccino Paçoca',      d: 'Café especial, leite vaporizado e paçoca, finalizado com creme de amendoim.', p: 17.90 },
      { n: 'Capuccino Avelã',       d: 'Café especial, leite vaporizado, avelã e chocolate meio amargo.', p: 17.90 },
      { n: 'Latte Caramelo',        d: 'Café especial, leite vaporizado e caramelo salgado.', p: 17.90 },
      { n: 'Matcha Latte',          d: 'Matcha e leite vaporizado, com toque de baunilha.', p: 17.90 },
      { n: 'Latte Pistache',        d: 'Café especial, leite vaporizado e pistache.', p: 19.90 },
      { n: 'Chocolate Quente',      d: 'Chocolate quente cremoso.', p: 19.90 },
      { n: 'Capuccino Bom Jesus',   d: 'Café especial, ganache de chocolate ao leite vaporizado, canela e chocolate 50%.', p: 17.90, casa: 'O querido da casa' },
      { n: 'Capuccino Alpino',      d: 'Café especial, leite vaporizado, chocolate alpino, com borda de chocolate.', p: 17.90 },
      { n: 'Café Filtrado',         d: 'Café especial coado no método V60.', p: 9.90, desde: true }
    ]
  },
  {id: 'matte', nome: 'Chá Matte Gelado', vol: '600 ml',
    itens: [
      { n: 'Matte Cranberry',            d: 'Chá matte gelado com toque de cranberry.', p: 14.90 },
      { n: 'Matte Limão',                d: 'Chá matte gelado com toque de limão.', p: 14.90 },
      { n: 'Matte Maçã Verde',           d: 'Chá matte gelado com toque de maçã verde.', p: 14.90 },
      { n: 'Matte Tradicional',          d: 'Chá matte gelado com toque de xarope de açúcar.', p: 11.90 },
      { n: 'Matte Abacaxi com Menta',    d: 'Chá matte gelado com toque de abacaxi com menta.', p: 15.90 },
      { n: 'Matte Abacaxi com Gengibre', d: 'Chá matte gelado com toque de abacaxi com gengibre.', p: 15.90 },
      { n: 'Matte Pêssego',              d: 'Chá matte gelado com suco de pêssego.', p: 15.90 },
      { n: 'Matte Limão Siciliano',      d: 'Chá matte gelado com suco de limão siciliano.', p: 14.90 },
      { n: 'Matte Capim Santo e Limão',  d: 'Chá matte gelado com suco de limão e capim santo.', p: 15.90 },
      { n: 'Matte Menta',                d: 'Chá matte gelado e menta.', p: 15.90 },
      { n: 'Matte Tangerina',            d: 'Chá matte gelado e tangerina.', p: 14.90 },
      { n: 'Matte Maracujá',             d: 'Chá matte gelado e maracujá.', p: 15.90 }
    ]
  },
  {id: 'bebidas', nome: 'Bebidas', consulte: true,
    intro: 'Uma variedade de bebidas e refrigerantes. Consulte nossos baristas.',
    itens: []
  },
  {id: 'sobremesas', nome: 'Sobremesas', consulte: true,
    intro: 'Feitas para adoçar o seu café e o seu dia: nossas sobremesas são incríveis. Consulte nosso atendimento.',
    itens: []
  },
  {id: 'proteico', nome: 'Shake Proteico', vol: '600 ml',
    intro: 'Rico em fibras e proteínas, para quem busca manter a dieta. 30 g de whey protein, chia, colágeno, aveia, creatina e banana.',
    itens: [
      { n: 'Shake Proteico', d: 'Sabores: Frutas vermelhas · Passion Fruit · Pistache · Paçokita', p: 25.90,
        opcoes: ['Frutas vermelhas', 'Passion Fruit', 'Pistache', 'Paçokita'] }
    ]
  },
  {id: 'salgados', nome: 'Salgados', consulte: true,
    intro: 'Desfrute de uma variedade de salgados de alta qualidade, preparados no forno e crocantes por fora e macios por dentro. Vale a pena experimentar cada um deles! Consulte nossos colaboradores para mais informações.',
    itens: []
  },
  {id: 'sucos', nome: 'Sucos Havaianos', consulte: true,
    itens: [
      { n: 'Havaí',                  d: 'Abacaxi da fruta, limão e gengibre.', p: null },
      { n: 'Kailua',                 d: 'Manga Tommy e morangos frescos da fruta.', p: null },
      { n: 'Bali',                   d: 'Laranja natural e morango da terra.', p: null },
      { n: 'Koloa',                  d: 'Suco de uva Vitória.', p: null },
      { n: 'Suco de Laranja Natural', d: '', p: null }
    ]
  },
  {id: 'soda', nome: 'Soda Italiana',
    itens: [
      { n: 'Soda Italiana',          d: 'Água com gás e xarope. Escolha o sabor: maçã verde, frutas vermelhas, limão siciliano, morango, tangerina ou menta.', p: 18.90,
        opcoes: ['Maçã verde', 'Frutas vermelhas', 'Limão siciliano', 'Morango', 'Tangerina', 'Menta'] },
      { n: 'Soda Italiana Frederik', d: 'Água com gás, tangerina, limão siciliano e gelo.', p: 19.90 }
    ]
  },
  {id: 'redbull', nome: 'Red Bull Coffee',
    intro: 'Combinação perfeita do nosso café especial com Red Bull e especiarias, para deixar seu dia contagiante.',
    itens: [
      { n: 'Red Bull Coffee', d: 'Escolha o seu Red Bull.', p: 22.90 }
    ]
  }
];
