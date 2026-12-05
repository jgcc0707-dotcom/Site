/* ============================================================
   URBAN CAFÉ — dados da casa (edite aqui)
   Tudo que estiver vazio ('') fica oculto no site automaticamente.
   ============================================================ */
window.URBAN = {
  nome: 'URBAN CAFÉ',
  frase: 'Happiness smells like coffee',
  instagram: 'urbancafepp',
  instagramUrl: 'https://www.instagram.com/urbancafepp/',
  instagramNumeros: { posts: '1.614', seguidores: '20,2 mil' }, // conforme perfil no Instagram
  cardapioOnline: 'https://urbancafe.saipos.com/',
  linktree: 'https://linktr.ee/urbancafepp',

  endereco: {
    rua: 'Avenida Quatorze de Setembro, 1350',
    cidade: 'Presidente Prudente – SP',
    cep: '19014-000'
  },

  /* WhatsApp oficial: preencha só com números, com DDI e DDD. Ex.: '5518999999999'.
     Enquanto vazio, os botões de WhatsApp não aparecem. */
  // Número exibido no perfil do Urban Café no Google (+55 18 99777-9344). CONFIRMAR com a loja que é o WhatsApp de pedidos.
  whatsapp: '5518997779344',
  telefone: '',
  email: '',

  /* Horários — 0 = domingo ... 6 = sábado. null = não informado. */
  horarios: {
    0: ['08:00', '13:00'],
    1: null, // Segunda: não informado
    2: ['09:00', '19:00'],
    3: ['09:00', '19:00'],
    4: ['09:00', '19:00'],
    5: ['09:00', '19:00'],
    6: ['09:00', '19:00']
  },

  /* Google — nota conforme o perfil do Urban Café no Google Maps */
  google: {
    nota: 4.7,
    url: 'https://maps.google.com/?cid=3776117296416794656'
  },

  /* Avaliações do Google: cole aqui somente avaliações reais, copiadas do Google.
     Exemplo: { nome: 'Nome como aparece no Google', estrelas: 5, quando: 'há 2 meses', texto: '...' }
     Enquanto a lista estiver vazia, o site mostra só a nota e os botões para o Google. */
  avaliacoes: [
    { nome: 'Nátaly Marys', estrelas: 5, quando: '2 meses atrás', detalhes: 'Comida: 5 | Serviço: 5 | Ambiente: 5',
      texto: 'Tem meu coração todinho! Ambiente, comida, atendimento, preço, qualidade. Tudo sempre muito bom.' },
    { nome: 'Caroline de Fátima Lopes Martins', estrelas: 5, quando: '2 anos atrás', detalhes: 'Comida: 5 | Serviço: 5 | Ambiente: 5',
      texto: 'O lugar é uma graça! Tem bastante opções de doces e salgados; além dos cafés e sucos! Recomendo muito e com toda certeza, voltaria. O atendimento é bom, nota 10.' },
    { nome: 'Barbara W', estrelas: 5, quando: '3 anos atrás', detalhes: 'Comida: 5 | Serviço: 5 | Ambiente: 5',
      texto: 'Eu sempre vou e amo! Sou cliente fiel! Tudo bem feito, rápido e ótimo atendimento. Além de todos os pedidos sempre serem muito gostosos 👏' },
    { nome: 'André', estrelas: 5, quando: '6 anos atrás',
      texto: 'Excelente atendimento e ótima localização. Provamos alguns pratos, incluindo os ovos mexidos com torradas, a torta de limão e a palha italiana (que é um doce brasileiro), muito bem preparados. O cardápio é bem variado, entre vários tipos de cafés e smoothies, doces e salgados.\nVale a visita!' }
  ],

  /* Texto institucional: deixe vazio até a casa enviar a história oficial. */
  historia: ''
};
