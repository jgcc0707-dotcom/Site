/* Dados do site. Tudo aqui saiu das capturas do Instagram, Facebook e WhatsApp.
   Itens marcados com null ainda não foram confirmados e ficam fora da página. */
window.SITE = {
  nome: 'Dani Pontello',
  marca: 'Dani Pontello Micropigmentação',
  cidade: 'Marília – SP',
  assistente: 'Renata',

  whatsapp: '5514998008020',            /* WhatsApp verificado "Renata Assistente." */
  telefones: [
    { rotulo: '(14) 99800-8020', tel: '+5514998008020', whats: true },
    { rotulo: '(14) 99775-8283', tel: '+5514997758283', whats: false }   /* aparece no nome da página do Facebook */
  ],
  mensagemPadrao: 'Olá, Renata! Vim pelo site da Dani Pontello e gostaria de agendar um atendimento.',

  instagram: 'danipontello_pmu',
  linktree: 'https://linktr.ee/danipontellopmu',
  facebook: null,                       /* endereço da página ainda não informado */

  numeros: {
    igSeguidores: '50,9 mil',
    igPosts: '1.717',
    fbSeguidores: '10 mil',
    fbRecomendam: '100%',
    fbAvaliacoes: 47
  },

  endereco: { rua: 'Av. Pedro de Toledo, 358', cidade: 'Marília – SP' },
  mapaBusca: 'Av. Pedro de Toledo, 358, Marília - SP',

  /* WhatsApp: segunda a sábado somente com hora marcada, domingo fechada.
     O horário em si não foi informado, por isso o site não mostra horas. */
  dias: [null, true, true, true, true, true, true],

  premios: [
    { pais: 'Holanda', flag: 'nl' },
    { pais: 'Argentina', flag: 'ar' }
  ],

  /* Procedimentos exatamente como estão na bio. Sem preços: valores pelo WhatsApp. */
  procedimentos: [
    { id: 'sobrancelhas', nome: 'Sobrancelhas', area: 'brow',
      desc: 'Desenho e pigmentação dos fios para preencher falhas e definir o formato das sobrancelhas.' },
    { id: 'olhos', nome: 'Olhos', area: 'eye',
      desc: 'Micropigmentação rente à linha dos cílios, para marcar o olhar sem depender da maquiagem.' },
    { id: 'labios', nome: 'Lábios', area: 'lip',
      desc: 'Pigmento nos lábios para devolver cor e contorno.' },
    { id: 'capilar', nome: 'Micro capilar', area: 'hair',
      desc: 'Pigmentação do couro cabeludo que imita os fios nas áreas de falha.' },
    { id: 'areolas', nome: 'Reconstrução de aréolas', area: 'areola',
      desc: 'Pigmentação que recria a cor e o formato da aréola.' },
    { id: 'remocao', nome: 'Remoção a laser', area: 'laser',
      desc: 'Laser para clarear ou remover uma micropigmentação antiga.' }
  ],

  /* Perguntas que a própria Dani publicou no Instagram. As respostas ficam lá. */
  perguntasIG: ['A nanocapilar fica artificial?', 'A nanocapilar é cara?'],

  destaques: ['treinos', 'Feedback', 'Areolas', 'Remoção']
};
