/**
 * Pizzaria & Choperia Nº 1 — dados transcritos do cardápio oficial (PDF "REDESIGN II", 10 páginas).
 * O PDF não traz preços: `price` fica vazio e o site não exibe valor.
 * Para mostrar preços, preencha `price` (número) em cada item.
 * Correções feitas: somente erros de digitação evidentes (ex.: "Tomare" → "Tomate", "Caturiry" → "Catupiry").
 */
export const casa = {
  nome: 'Pizzaria & Choperia Nº 1',
  instagram: { handle: '@pizzaria_n1', url: 'https://www.instagram.com/pizzaria_n1/' },
  endereco: 'Av. Coronel José Soares Marcondes, 3.711',
  mapa: 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent('Pizzaria Nº 1, Av. Coronel José Soares Marcondes, 3711'),
};

export interface Item {
  name: string;
  desc?: string;
  /** Preço em reais. Vazio = não exibido. */
  price?: number;
  photo?: string;
}
export interface Category {
  id: string;
  title: string;
  /** Subtítulo exibido sob o título da categoria */
  note?: string;
  cover?: string;
  /** "cards" = nome + descrição em destaque; "list" = lista compacta */
  layout: 'cards' | 'list';
  groups: { title?: string; items: Item[] }[];
}

const it = (name: string, desc?: string, photo?: string): Item => ({ name, desc, photo });

export const rodizio = {
  salgadas: ['Abobrinha', 'Alho e Óleo', 'Atum', 'Baiana', 'Berinjela', 'Brócolis', 'Calabresa', 'Catufrango', 'Civeta', 'Escarola', 'Espanhola', 'Frango c/ Milho', 'Mussarela', 'Nº 1', 'Portuguesa', 'Palmito', 'Quatro Queijos', 'Romana', 'Rúcula', 'Strogonoff'],
  doces: ['Abóbora com Coco', 'Açaí', 'Banana', 'Banana com Chocolate', 'Califórnia', 'Chocolate', 'Ferrero Rocher', 'Kit Kat', 'Leite Ninho', 'Nutella', 'M&M’s', 'Prestígio', 'Romeu e Julieta', 'Sonho de Valsa', 'Sorvete'],
};

export const categories: Category[] = [
  {
    id: 'pizzas',
    title: 'Pizzas',
    cover: 'calabresa.webp',
    layout: 'cards',
    groups: [
      {
        items: [
          it('Alho e Óleo', 'Mussarela, alho frito e azeitonas'),
          it('Aliche', 'Mussarela, aliche e azeitonas'),
          it('Atum', 'Atum, mussarela e azeitonas'),
          it('Brócolis', 'Brócolis, tomates secos, alho frito e azeitonas'),
          it('Bacalhau', 'Bacalhau desfiado ao molho, mussarela e azeitonas'),
          it('Baiana', 'Mussarela, calabresa moída, cebola e azeitonas'),
          it('CatuFrango', 'Peito de frango desfiado, catupiry, mussarela e azeitonas'),
          it('CatuFramilho', 'Peito de frango desfiado, catupiry, milho, mussarela e azeitonas'),
          it('CatuFrango c/ Palmito', 'Peito de frango desfiado, catupiry, palmito, mussarela e azeitonas'),
          it('Calabresa', 'Mussarela, calabresa e azeitonas', 'calabresa.webp'),
          it('CatuCalabresa', 'Catupiry, mussarela, calabresa e azeitonas'),
          it('CatuBaiana', 'Catupiry, mussarela, calabresa moída, cebola e azeitonas'),
          it('Camarão', 'Camarão ao molho, mussarela e azeitonas'),
          it('CatuBacalhau', 'Catupiry, bacalhau desfiado ao molho, mussarela e azeitonas'),
          it('CatuCamarão', 'Catupiry, camarão ao molho, mussarela e azeitonas'),
          it('Catupiry', 'Molho de tomate, catupiry, mussarela e azeitonas'),
          it('Carne Seca', 'Catupiry, carne seca desfiada, cebola, mussarela e azeitonas'),
          it('CatuLombo', 'Catupiry, lombo canadense, cebola, mussarela e azeitonas'),
          it('Champignon', 'Champignon, mussarela, tomate picado, cebola e azeitonas'),
          it('CatuChampignon', 'Catupiry, champignon, mussarela, tomate, cebola e azeitonas'),
          it('CatuAtum', 'Atum, catupiry, mussarela e azeitonas'),
          it('Escarola', 'Escarola refogada, aliche, mussarela e azeitonas'),
          it('Espanhola', 'Palmito, bacon, mussarela e azeitonas'),
          it('Frango', 'Peito de frango desfiado, mussarela e azeitonas'),
          it('Frango com Milho', 'Peito de frango desfiado, milho, mussarela e azeitonas'),
          it('Filé Mignon', 'Filé em tiras, mussarela e azeitonas'),
          it('Lombo', 'Mussarela, lombo canadense, cebola e azeitonas'),
          it('Marguerita', 'Mussarela, tomate picado, manjericão e azeitonas'),
          it('Mussarela', 'Mussarela, tomates em rodelas e azeitonas', 'mussarela.webp'),
          it('Milho Verde', 'Mussarela, milho verde e azeitonas'),
          it('Pernil (Porco)', 'Pernil defumado, cebola, azeitonas e mussarela'),
          it('Portuguesa à Moda', 'Mussarela, presunto, calabresa, ervilha, ovos, cebola, bacon e azeitonas'),
          it('Pizza Nº 1', 'Mussarela, tomate, calabresa, salame, creme de leite e azeitonas'),
          it('Pepperoni', 'Mussarela, pepperoni e azeitonas'),
          it('Palmito', 'Palmito, mussarela e azeitonas'),
          it('Palmito c/ Molho Rosé', 'Palmito, mussarela, azeitonas e molho rosé'),
          it('CatuPalmito', 'Catupiry, palmito, mussarela e azeitonas'),
          it('Romana', 'Mussarela, aliche, cebola, tomate e azeitonas'),
          it('Rúcula', 'Mussarela de búfala, tomate seco, rúcula e azeitonas', 'rucula.webp'),
          it('Strogonoff', 'Filé em pedaços ao molho com champignon'),
          it('Tomate Seco', 'Mussarela, tomate seco, ervas finas e azeitonas'),
          it('4 Queijos', 'Catupiry, parmesão, provolone, mussarela e azeitonas'),
        ],
      },
    ],
  },
  {
    id: 'pizzas-doces',
    title: 'Pizzas doces',
    cover: 'kitkat.webp',
    layout: 'cards',
    groups: [
      {
        items: [
          it('Califórnia', 'Mussarela, figo, pêssego, abacaxi e cereja'),
          it('Catu Califórnia', 'Mussarela, catupiry, figo, pêssego, abacaxi e cereja'),
          it('Banana', 'Mussarela, banana, açúcar e canela'),
          it('Romeu e Julieta', 'Mussarela e goiabada'),
          it('Chocolate', 'Chocolate e cereja'),
          it('Kit Kat', 'Nutella com 1 Kit Kat por cima de cada pedaço', 'kitkat.webp'),
          it('Ferrero Rocher', 'Nutella, castanha de caju e ½ Ferrero em cima de cada pedaço'),
          it('Sonho de Valsa', 'Chocolate branco com Sonho de Valsa picado, ½ Sonho de Valsa em cima de cada pedaço e um fio de cobertura de chocolate'),
          it('Sorvete', 'Nutella com 1 bola de sorvete de creme e uma casquinha por pedaço de pizza', 'sorvete.webp'),
          it('Leite Ninho', 'Nutella com leite Ninho polvilhado por cima e 1 fatia de morango por pedaço'),
          it('Brigadeiro', 'Chocolate e cereja'),
          it('Confete', 'Chocolate e confete'),
          it('Nutella', 'Nutella e castanha de caju por cima', 'nutella.webp'),
          it('Açaí', 'Nutella com 1 bola de açaí por pedaço, castanha de caju, leite Ninho polvilhado por cima e morango'),
        ],
      },
    ],
  },
  {
    id: 'executivos',
    title: 'Pratos executivos',
    note: 'Carne bovina ou frango',
    cover: 'barretos.webp',
    layout: 'list',
    groups: [
      {
        items: [
          it('Filé à Parmegiana', 'Com purê e arroz'),
          it('Filé ao Molho Madeira', 'Com purê e arroz'),
          it('Filé Grelhado', 'Com legumes e arroz'),
          it('Filé Grelhado', 'Com fritas'),
          it('Filé Barretos Grelhado', 'Com presunto, palmito, batata cozida, ervilhas, ovo e bacon, com arroz'),
        ],
      },
    ],
  },
  {
    id: 'files',
    title: 'Filés',
    cover: 'parmegiana.webp',
    layout: 'list',
    groups: [
      {
        title: 'Frango',
        items: [
          it('Filé de Frango à Hollywood', 'À milanesa, enrolado com queijo e presunto, legumes, frutas, purê e catupiry'),
          it('Filé de Frango à Carioca', 'À milanesa com molho de tomate coberto com queijo, presunto, palmito, purê e banana à milanesa'),
          it('Supremo de Frango', 'À milanesa com legumes, suflê de milho e purê'),
          it('Frango à Sidnei', 'À milanesa com legumes, creme de leite, purê e fritas'),
          it('Filé de Frango Grelhado com Bacon'),
        ],
      },
      {
        title: 'Carne bovina',
        items: [
          it('Filé à Inglesa', 'Filé alto, mal passado, com alho e óleo, batata sauté e arroz com ervilha'),
          it('Filé à Moda da Casa', 'À milanesa com molho de tomate, presunto, ervilha, queijo, legumes, banana à milanesa, purê e fritas'),
          it('Filé à Carioca', 'À milanesa com molho, queijo, palmito, presunto, ervilha, banana e purê'),
          it('Filé à Barretos', 'Grelhado com presunto, palmito, batata cozida, ervilha, ovo e bacon'),
          it('Filé ao Molho Madeira', 'Grelhado com molho madeira com champignon e purê'),
          it('Filé à Cubana', 'À milanesa com legumes, ovo, fritas, figo e pêssego'),
          it('Filé com Palmito', 'Grelhado com palmito na manteiga'),
          it('Filé com Brócolis', 'Grelhado com brócolis e alho'),
          it('Filé à Hollywood', 'À milanesa, enrolado com presunto e queijo, legumes, frutas, catupiry e purê'),
          it('Filé à Rio Grande', 'Grelhado com fritas, farofa e banana à milanesa'),
          it('Filé com Fritas', 'Grelhado'),
          it('Filé Medalhão', 'Filé enrolado com bacon, molho madeira, champignon e purê'),
          it('Filé à Cavalo Acebolado', 'Grelhado com ovo e cebola'),
          it('Filé à Parmegiana', 'À milanesa com queijo, molho de tomate e purê', 'parmegiana.webp'),
          it('À Milanesa', 'À milanesa com fritas'),
          it('Filé Alho e Óleo', 'Grelhado'),
          it('Strogonoff c/ Fritas', 'Pedaços de filé ao molho e champignon, acompanhado de fritas'),
        ],
      },
    ],
  },
  {
    id: 'especiais',
    title: 'Pratos especiais',
    layout: 'list',
    groups: [
      {
        items: [
          it('Galinhada', 'Frango na junta ao molho, com ervilha, arroz e palmito'),
          it('Strogonoff de Frango', 'Arroz ao molho de tomate com frango em cubos'),
          it('Canja de Frango', 'Com frango desfiado e arroz'),
        ],
      },
    ],
  },
  {
    id: 'massas',
    title: 'Massas',
    layout: 'list',
    groups: [
      {
        items: [
          it('Espaguete Parisiense', 'Frango, ervilha, presunto, palmito e mussarela'),
          it('Espaguete Alho e Óleo', 'Com molho de tomate e carne moída'),
          it('Espaguete Bolonhesa'),
          it('Lasanha ao Molho Branco', 'Com presunto'),
          it('Lasanha à Bolonhesa', 'Com molho de tomate e carne moída'),
        ],
      },
    ],
  },
  {
    id: 'saladas',
    title: 'Saladas',
    layout: 'list',
    groups: [
      {
        items: [
          it('Completa', 'Palmito, alface, tomate, legumes, presunto, cebola, azeitonas e queijo'),
          it('Palmito e Azeitona'),
          it('Alface, Tomate, Cebola e Azeitona'),
        ],
      },
    ],
  },
  {
    id: 'porcoes',
    title: 'Porções',
    cover: 'porcoes.webp',
    layout: 'list',
    groups: [
      {
        items: [
          it('Provolone à Doré'),
          it('Salame'),
          it('Calabresa Acebolada'),
          it('Filé Aperitivo Acebolado'),
          it('Frango a Passarinho c/ Bacon e Polenta Frita', undefined, 'porcoes.webp'),
          it('Fritas'),
          it('Arroz Branco'),
          it('Arroz com Milho'),
          it('Arroz à Grega'),
          it('Torrada com Provolone e Alho'),
          it('Carne de Sol', 'Com torradas na manteiga'),
          it('Carpaccio', 'Fatias finas de carne, com molho de mostarda, alcaparra e parmesão'),
        ],
      },
    ],
  },
  {
    id: 'lanches',
    title: 'Lanches',
    layout: 'list',
    groups: [
      {
        items: ['Americano no Pão', 'Americano no Prato', 'Marta Rocha', 'Cheese Salada', 'Cheese Bacon', 'Cheese Bacon Salada', 'Cheese Burguer', 'Cheese Frango', 'Cheese Frango Salada com Milho', 'Cheese Tudo', 'Cheese Frango Tudo'].map((n) => it(n)),
      },
    ],
  },
  {
    id: 'sobremesas',
    title: 'Sobremesas e sorvetes',
    layout: 'list',
    groups: [
      { title: 'Sobremesas', items: [it('Sorvete com Figo e Creme de Leite'), it('Sorvete com Abacaxi e Creme de Leite'), it('Sorvete com Pêssego e Creme de Leite'), it('Café Expresso')] },
      { title: 'Sorvetes', items: ['Taça Simples', '½ Taça Simples', 'Colegial', 'Sundae', 'Banana Split', 'Milk Shake', 'Vaca Preta'].map((n) => it(n)) },
    ],
  },
  {
    id: 'vinhos',
    title: 'Vinhos nacionais e importados',
    layout: 'list',
    groups: [
      {
        items: [
          it('Jarra', '600 ml'),
          it('Taça', '250 ml'),
          it('Classic Tinto Suave', '750 ml'),
          it('St. James Tinto Suave', '750 ml'),
          it('Santa Helena', 'Chile · Tinto seco · 750 ml'),
          it('Cella Itália', 'Branco e tinto · 750 ml'),
          it('Miolo', 'Tinto seco · 750 ml'),
          it('Casillero del Diablo', '750 ml'),
          it('Concha y Toro', 'Tinto · 750 ml'),
        ],
      },
    ],
  },
  {
    id: 'bebidas',
    title: 'Bebidas',
    layout: 'list',
    groups: [
      {
        title: 'Chopp e cervejas',
        items: [it('Chopp', '250 ml'), it('Cervejas', 'Brahma, Skol e Antarctica Original, Stella Artois e Heineken'), it('Império'), it('Brahma Zero', 'Lata'), it('Malzbier', 'Long neck')],
      },
      {
        title: 'Sem álcool',
        items: [
          it('Água Mineral'),
          it('Refrigerantes', '290 ml'),
          it('Refrigerante', 'Lata'),
          it('Sucos', 'Laranja, abacaxi, caju, goiaba, limão, acerola, maracujá e morango · 250 ml'),
          it('Sucos com Leite'),
          it('H2O e Limoneto'),
          it('Red Bull'),
        ],
      },
      {
        title: 'Destilados e drinks',
        items: [
          it('Caipirinha de Pinga', '25 ml'),
          it('Caipirinha de Vodka', '250 ml'),
          it('Campari'),
          it('Martini'),
          it('Menta'),
          it('Vodka Orloff ou Smirnoff'),
          it('Cuba Libre'),
          it('Hi-Fi'),
          it('Gin Seagers'),
          it('Gin Tônica'),
          it('Conhaque Presidente ou Dreher'),
          it('Conhaque Domecq'),
          it('Tequila José Cuervo'),
          it('Steinhäger'),
          it('Smirnoff Ice'),
          it('Whisky White Horse (Cavalo Branco)'),
          it('Whisky Chivas, Black Label ou Old Parr'),
          it('Whisky Red'),
          it('Licor de Amarula'),
          it('Licor Cointreau'),
        ],
      },
    ],
  },
  {
    id: 'coqueteis',
    title: 'Coquetéis',
    layout: 'list',
    groups: [
      {
        items: [
          it('Batidas Cremosas', 'Sorvete, leite condensado com champagne ou vodka'),
          it('Nº 1', 'Vodka ou Martini, sorvete de morango e creme de leite'),
          it('Nº 1', 'Vodka ou champagne, licor de cacau, canela em pó e creme de leite'),
        ],
      },
    ],
  },
];

export const img = (f: string) => `${import.meta.env.BASE_URL}img/${f}`;
export const brl = (n: number) => n.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
export const count = (c: Category) => c.groups.reduce((n, g) => n + g.items.length, 0);
