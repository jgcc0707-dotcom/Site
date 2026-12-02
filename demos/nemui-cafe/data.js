/**
 * Nemui Café — cardápio.
 * Produtos, preços e descrições transcritos do cardápio impresso da casa.
 *
 * CAMPOS CONFIGURÁVEIS (deixe '' para esconder no site):
 *   whatsapp  → só dígitos com DDI e DDD, ex.: '5518999999999'
 *   instagram → '@perfil'
 *   endereco, horarios → texto livre
 *
 * FOTOS: `foto` aponta para img/. As fotos atuais são ILUSTRATIVAS (banco de imagens
 * Unsplash, licença livre). Para usar fotos oficiais, troque o arquivo e mude `ilustrativa`
 * para false. Produtos sem foto exibem uma ilustração desenhada à mão.
 */
window.NEMUI = {
  config: {
    nome: 'Nemui Café',
    nomeJapones: 'ねむいカフェ',
    frase: 'Um pequeno momento de tranquilidade.',
    whatsapp: '',
    mensagemWhatsapp: 'Olá, Nemui Café! Vi o cardápio e gostaria de',
    instagram: '',
    endereco: '',
    horarios: [], // ex.: [['Terça a sexta', '8h às 18h'], ['Sábado', '9h às 14h']]

    /**
     * PEDIDO PRESENCIAL pelo cardápio (QR Code na mesa).
     * O cliente monta o pedido e, ao finalizar, recebe uma tela para mostrar no balcão.
     * Se `whatsapp` estiver preenchido, também pode enviar o pedido para o balcão por lá.
     * Para QR Code por mesa, use o link com ?mesa=NÚMERO (ex.: .../?mesa=4).
     */
    pedidoPresencial: true,
    pagamento: 'Pagamento no caixa.',
  },

  categorias: [
    {
      id: 'quentes',
      nome: 'Bebidas quentes',
      jp: 'ホット',
      ilustracao: 'xicara',
      nota: 'Todas as bebidas com leite podem ser trocadas por leite vegetal de aveia.',
      itens: [
        { nome: 'Americano', preco: 10, desc: 'Espresso com água', foto: 'americano', tags: ['cafe'] },
        { nome: 'Café coado', preco: 12, desc: 'Método V60', foto: 'coado', tags: ['cafe'] },
        { nome: 'Espresso', preco: 8, desc: '30 ml', foto: 'espresso', tags: ['cafe'] },
        { nome: 'Espresso duplo', preco: 12, desc: '50 ml', foto: 'espresso-duplo', tags: ['cafe'] },
        { nome: 'Cappuccino italiano', preco: 14, desc: 'Espresso, leite vaporizado e espuma', foto: 'cappuccino-italiano', tags: ['cafe', 'leite'] },
        { nome: 'Cappuccino Nemui', preco: 16, desc: 'Adoçado e cremoso (contém cacau e canela)', foto: 'cappuccino-nemui', tags: ['cafe', 'leite'], destaque: 'Da casa' },
        { nome: 'Café latte', preco: 16, desc: 'Espresso, leite vaporizado', foto: 'latte', tags: ['cafe', 'leite'] },
        { nome: 'Macchiato', preco: 12, desc: 'Espresso com espuma de leite', foto: 'macchiato', tags: ['cafe', 'leite'] },
        { nome: 'Mocha', preco: 14.9, foto: 'mocha', desc: 'Espresso, leite vaporizado e calda (calda de chocolate ou caramelo de missô)', ilustracao: 'xicara', tags: ['cafe', 'leite'], especial: 'missô', opcoes: { titulo: 'Calda', itens: ['Chocolate', 'Caramelo de missô'] } },
        { nome: 'Chocolate quente', preco: 15, desc: 'Ganache de chocolate com leite vaporizado', foto: 'chocolate-quente', ilustracao: 'caneca', tags: ['leite'] },
        { nome: 'Matcha latte', preco: 22, desc: 'Matcha com leite vaporizado', foto: 'matcha-latte', tags: ['matcha', 'leite'] },
      ],
    },
    {
      id: 'geladas',
      nome: 'Bebidas geladas',
      jp: 'アイス',
      ilustracao: 'copo',
      nota: 'Todas as bebidas com leite podem ser trocadas por leite vegetal de aveia.',
      itens: [
        { nome: 'Cold brew', preco: 16, desc: 'Café extraído a frio por infusão com gelo', foto: 'cold-brew', ilustracao: 'copo', tags: ['cafe'] },
        { nome: 'Black sesame latte', preco: 24, foto: 'black-sesame', desc: 'Pasta de gergelim preto com leite e gelo', ilustracao: 'gergelim', tags: ['leite'], destaque: 'Especial', especial: 'gergelim preto' },
        { nome: 'Iced americano', preco: 12, desc: '', foto: 'iced-americano', ilustracao: 'copo', tags: ['cafe'] },
        { nome: 'Iced chocolate', preco: 17, desc: '', foto: 'iced-chocolate', ilustracao: 'copo', tags: ['leite'] },
        { nome: 'Iced latte', preco: 18, desc: '', foto: 'iced-latte', tags: ['cafe', 'leite'] },
        { nome: 'Iced mocha', preco: 16.9, desc: '', foto: 'iced-mocha', tags: ['cafe', 'leite'] },
        { nome: 'Soda italiana', preco: 16, desc: 'Xarope (lichia, maçã-verde, melão e yuzu) e água com gás', foto: 'soda-italiana', ilustracao: 'soda', tags: [], especial: 'yuzu', opcoes: { titulo: 'Sabor do xarope', itens: ['Lichia', 'Maçã-verde', 'Melão', 'Yuzu'] } },
        { nome: 'Iced matcha latte', preco: 24, desc: 'Matcha com leite e gelo', foto: 'iced-matcha', ilustracao: 'matcha', tags: ['matcha', 'leite'] },
        { nome: 'Mango matcha latte', preco: 26.9, foto: 'mango-matcha', desc: 'Matcha com leite, gelo e creme de manga', ilustracao: 'manga', tags: ['matcha', 'leite'], destaque: 'Especial' },
        { nome: 'Strawberry matcha latte', preco: 26.9, foto: 'strawberry-matcha', desc: 'Matcha com leite, gelo e purê de morango', ilustracao: 'morango', tags: ['matcha', 'leite'], destaque: 'Especial' },
      ],
    },
    {
      id: 'salgadas',
      nome: 'Opções salgadas',
      jp: 'フード',
      ilustracao: 'sanduiche',
      nota: 'Todos os pães de forma são shokupan.',
      itens: [
        { nome: 'Pão de queijo', preco: 8, foto: 'pao-de-queijo', desc: '', ilustracao: 'paodequeijo', tags: [] },
        { nome: 'Pão de queijo com kimchi', preco: 14.9, foto: 'pao-de-queijo', desc: '', ilustracao: 'paodequeijo', tags: ['picante'], especial: 'kimchi' },
        { nome: 'Pão na chapa', preco: 10, desc: '', foto: 'pao-na-chapa', ilustracao: 'pao', tags: [] },
        { nome: 'Queijo quente', preco: 16.9, desc: '', foto: 'queijo-quente', ilustracao: 'sanduiche', tags: [] },
        { nome: 'Queijo quente com kimchi', preco: 24.9, desc: '', foto: 'queijo-quente', ilustracao: 'sanduiche', tags: ['picante'], especial: 'kimchi' },
        { nome: 'Queijo quente com furikake', preco: 18.9, desc: '', foto: 'queijo-quente', ilustracao: 'sanduiche', tags: [], especial: 'furikake' },
        { nome: 'Tamago sando', preco: 22.9, foto: 'tamago', desc: 'Sanduíche japonês com maionese de ovo', ilustracao: 'tamago', tags: [], destaque: 'Da casa' },
      ],
    },
  ],

  /** Glossário do próprio cardápio. */
  glossario: [
    { termo: 'Shokupan', texto: 'Pão de leite japonês.' },
    { termo: 'Kimchi', texto: 'Acelga fermentada e temperada com alho, gengibre e pimenta.' },
    { termo: 'Furikake', texto: 'Mix de gergelim tostado e alga nori.' },
  ],

  matcha: 'O matcha é um chá verde em pó originado do leste asiático, rico em antioxidantes e L-teanina, para uma dose de energia e bem-estar.',

  /** Itens em destaque na vitrine, na ordem. */
  destaques: ['Black sesame latte', 'Mango matcha latte', 'Strawberry matcha latte', 'Tamago sando', 'Cappuccino Nemui'],
};
