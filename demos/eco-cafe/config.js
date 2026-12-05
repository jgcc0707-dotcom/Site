/* ============================================================
   ECO CAFÉ — dados da casa (edite aqui)
   Campos vazios ('') ficam ocultos no site automaticamente.
   ============================================================ */
window.ECO = {
  nome: 'ECO CAFÉ',
  instagram: 'ecocafepp',
  instagramUrl: 'https://www.instagram.com/ecocafepp/',
  instagramNumeros: { posts: '123', seguidores: '5.161' }, // conforme o perfil no Instagram (dez/2026)
  cardapioOnline: 'https://ecocafepp.cloudfy.net.br/home',

  endereco: {
    rua: 'Avenida da Saudade, 1900',
    complemento: 'Dentro do Eco Market',
    cidade: 'Presidente Prudente – SP',
    cep: '19050-310'
  },
  geo: { lat: -22.1398994, lng: -51.4079105 }, // conforme o sistema oficial de cardápio

  /* WhatsApp: número cadastrado como telefone/WhatsApp no sistema oficial de cardápio (Cloudfy).
     CONFIRMAR com a loja que é o número que recebe pedidos. Só números, com DDI e DDD. */
  whatsapp: '5518991657057',
  telefoneExibicao: '(18) 99165-7057',

  /* Link oficial do iFood: deixe vazio até a loja confirmar o link.
     Enquanto vazio, o site só indica o destaque "Delivery Ifood" do Instagram. */
  ifood: '',

  /* Horários — 0 = domingo ... 6 = sábado. null = fechado. Feriados: 08h às 12h. */
  horarios: {
    0: null,
    1: ['08:00', '19:00'],
    2: ['08:00', '19:00'],
    3: ['08:00', '19:00'],
    4: ['08:00', '19:00'],
    5: ['08:00', '19:00'],
    6: ['08:00', '12:00']
  },
  feriados: ['08:00', '12:00'],

  /* Google: preencha a nota e o link do perfil só com dados reais do Google. */
  google: { nota: null, url: '' },

  /* Avaliações: cole somente avaliações reais, copiadas da fonte, sem alterar o texto.
     Ex.: { nome: 'Nome como aparece', estrelas: 5, quando: 'há 2 meses', fonte: 'Google', texto: '...' }
     Enquanto vazio, o site mostra só o botão para ver as avaliações no Google. */
  avaliacoes: [],

  /* Texto institucional: deixe vazio até a casa enviar a história oficial. */
  historia: ''
};
