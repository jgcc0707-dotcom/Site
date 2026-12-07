/* Dados do site. Tudo aqui saiu das capturas do Instagram, Facebook e WhatsApp
   e da matéria do Marília Notícia sobre o novo espaço (27/06/2023).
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

  /* Fotos dos procedimentos. "real: true" = foto de divulgação do estúdio (Marília Notícia, 2023).
     As demais são ILUSTRATIVAS do Unsplash e ficam marcadas assim na página.
     Procedimentos exatamente como estão na bio. Sem preços: valores pelo WhatsApp. */
  procedimentos: [
    { id: 'sobrancelhas', nome: 'Sobrancelhas', foto: 'img/r-sobr-depois', w: 1600, h: 799, real: true, pos: '50% 50%', credito: 'Divulgação / Marília Notícia',
      desc: 'Desenho e pigmentação fio a fio para preencher falhas e definir o formato das sobrancelhas.' },
    { id: 'olhos', nome: 'Olhos', foto: 'img/p-olhos', w: 800, h: 1200, credito: 'Taylor Heery / Unsplash',
      desc: 'Micropigmentação rente à linha dos cílios, para marcar o olhar sem depender da maquiagem.' },
    { id: 'labios', nome: 'Lábios', foto: 'img/p-labios', w: 1200, h: 800, credito: 'freestocks / Unsplash',
      desc: 'Pigmento nos lábios para devolver cor e contorno.' },
    { id: 'capilar', nome: 'Micro capilar', foto: 'img/p-capilar', w: 800, h: 1200, credito: 'Sum Sum / Unsplash',
      desc: 'Pigmentação do couro cabeludo que imita os fios nas áreas de falha.' },
    { id: 'areolas', nome: 'Reconstrução de aréolas', foto: 'img/p-areolas', w: 1200, h: 800, credito: 'Look Studio / Unsplash',
      desc: 'Pigmentação que recria a cor e o formato da aréola.' },
    { id: 'remocao', nome: 'Remoção a laser', foto: 'img/p-laser', w: 900, h: 1200, credito: 'Sum Sum / Unsplash',
      desc: 'Laser para clarear ou remover micropigmentação e tatuagem antigas.' }
  ],

  /* Perguntas que a própria Dani publicou no Instagram. As respostas ficam lá. */
  perguntasIG: ['A nanocapilar fica artificial?', 'A nanocapilar é cara?'],

  destaques: ['treinos', 'Feedback', 'Areolas', 'Remoção']
};
