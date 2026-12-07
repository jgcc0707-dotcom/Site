/* Isabela Pinheiro – Estética. Dados do site: edite aqui, o restante lê deste arquivo.
   Fontes: perfil do Instagram @esteticaisabelapinheiro e perfil comercial do WhatsApp
   (capturas de 07/12/2026). Nada aqui foi inventado: o que não foi informado fica como pendente. */
window.SITE = {
  nome: 'Isabela Pinheiro',
  marca: 'Isabela Pinheiro – Esteticista',
  whatsapp: '5519988900317',
  telefoneExibicao: '(19) 98890-0317',
  instagram: 'esteticaisabelapinheiro',
  instagramNumeros: { posts: '116', seguidores: '602', data: 'dez/2026' },
  linktree: 'https://linktr.ee/estetica.isabelapinheiro',
  regiao: 'Sousas · Campinas – SP',
  /* Endereço completo ainda não informado. Quando tiver, preencha e troque o mapa da região pelo do endereço. */
  endereco: null,
  mapaEmbed: 'https://www.google.com/maps?q=Sousas%2C%20Campinas%20-%20SP&output=embed',
  mapaLink: 'https://www.google.com/maps/search/?api=1&query=Sousas%2C%20Campinas%20-%20SP',
  mensagemPadrao: 'Olá, Isabela! Conheci seu site e gostaria de saber mais sobre os procedimentos e agendar um horário.',

  /* 0 = domingo … 6 = sábado. null = fechado. Horários do perfil comercial do WhatsApp. */
  horarios: {
    0: null,
    1: ['08:00', '18:00'],
    2: ['08:00', '18:00'],
    3: ['08:00', '18:00'],
    4: ['08:00', '18:00'],
    5: ['08:00', '18:00'],
    6: ['08:00', '12:00']
  },

  /* Procedimentos citados no perfil. Valores não informados: são passados pelo WhatsApp (catálogo). */
  servicos: [
    { id: 'facial', nome: 'Estética facial', icone: 'face',
      desc: 'Cuidados para a pele do rosto, com protocolo pensado a partir das necessidades de cada pessoa.' },
    { id: 'corporal', nome: 'Estética corporal', icone: 'body',
      desc: 'Protocolos corporais exclusivos e personalizados, com técnica e foco em resultado.' },
    { id: 'peim', nome: 'PEIM – secagem de vasinhos', icone: 'drop',
      desc: 'Procedimento para secagem de vasinhos (microvasos). Veja um antes e depois publicado no perfil.' }
  ],

  /* Somente imagens publicadas no perfil @esteticaisabelapinheiro. */
  resultados: [
    { src: 'img/peim.webp', m: 'img/peim-720.webp', w: 1100, h: 1466, alt: 'Publicação do perfil com antes e depois de PEIM, secagem de vasinhos', legenda: 'PEIM · antes × depois' },
    { src: 'img/olho.webp', m: 'img/olho-720.webp', w: 1200, h: 1353, alt: 'Close do olhar de uma cliente, com sobrancelha e cílios em destaque', legenda: 'Close publicado no perfil' }
  ],

  /* Destaques do Instagram (nomes exatamente como no perfil). */
  destaques: ['Pós Graduação', 'Depoimentos', 'Catálogo', 'Beauty Fair']
};
