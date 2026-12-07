/* Lê Camilo — dados do site. Edite aqui; o restante do site lê deste arquivo.
   Fontes: briefing do cliente, arte de serviços (preços), perfil @lecamilomicro e
   perfil comercial do WhatsApp (horários, Pix, estacionamento) — capturas de 07/12/2026. */
window.LC = {
  nome: 'Lê Camilo',
  profissional: 'Alessandra Camilo',
  whatsapp: '5518981385523',
  telefoneExibicao: '(18) 98138-5523',
  instagram: 'lecamilomicro',
  instagramNumeros: { posts: '960', seguidores: '1.600', data: 'dez/2026' },
  bioSite: 'https://bio.site/lecamilomicro',
  facebookNome: 'Alessandra Camilo',
  facebookUrl: '', // link do Facebook ainda não informado
  localizacao: 'Região central da cidade',
  pagamento: ['Aceita Pix'],
  comodidades: ['Estacionamento na rua'],
  mensagemPadrao: 'Olá, Alessandra! Conheci seu site e gostaria de saber mais sobre os procedimentos e agendar um horário.',

  /* 0 = domingo … 6 = sábado. null = fechado. 'nao-informado' = sem horário confirmado. */
  horarios: {
    0: null,
    1: 'nao-informado',
    2: ['09:00', '18:00'],
    3: ['09:00', '18:00'],
    4: ['09:00', '18:00'],
    5: ['09:00', '18:00'],
    6: ['09:00', '15:00']
  },

  /* Valores exatamente como na tabela de serviços enviada. */
  servicos: [
    { id: 'design', grupo: 'Sobrancelhas', nome: 'Design de sobrancelhas', preco: 60, icone: 'brow', destaque: true,
      desc: 'Desenho e modelagem das sobrancelhas de acordo com os traços do seu rosto.' },
    { id: 'micro', grupo: 'Sobrancelhas', nome: 'Micropigmentação', preco: 700, icone: 'pen', destaque: true,
      desc: 'Pigmentação das sobrancelhas para preencher falhas e definir o desenho.' },
    { id: 'henna', grupo: 'Sobrancelhas', nome: 'Aplicação de henna', preco: 30, icone: 'drop',
      desc: 'Henna aplicada sobre o desenho para realçar a cor e o preenchimento.' },
    { id: 'coloracao', grupo: 'Sobrancelhas', nome: 'Aplicação de coloração', preco: 45, icone: 'tone',
      desc: 'Coloração dos fios para uniformizar o tom das sobrancelhas.' },
    { id: 'nariz', grupo: 'Depilação facial', nome: 'Depilação de nariz', preco: 15, icone: 'nose',
      desc: 'Remoção dos pelos da região do nariz.' },
    { id: 'buco', grupo: 'Depilação facial', nome: 'Depilação de buço', preco: 20, icone: 'lip',
      desc: 'Remoção dos pelos da região acima dos lábios.' },
    { id: 'facial', grupo: 'Depilação facial', nome: 'Depilação facial', preco: 40, icone: 'face',
      desc: 'Remoção dos pelos do rosto.' },
    { id: 'nuca', grupo: 'Depilação facial', nome: 'Depilação de nuca', preco: 30, icone: 'nape',
      desc: 'Remoção dos pelos da região da nuca.' }
  ],

  /* Google: nota e total conforme o perfil em 07/12/2026. Comentários copiados sem edição. */
  google: { nota: 5, total: 66, data: 'dezembro de 2026',
    url: 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent('Lê Camilo Design e Micropigmentação') },
  avaliacoes: [
    { nome: 'Wil Nascimento', estrelas: 5, quando: 'há um mês',
      texto: 'Adorei o resultado das sobrancelhas! O atendimento foi maravilhoso, com muita atenção, cuidado e profissionalismo. Ela entende muito bem do público masculino e sabe deixar o resultado natural, respeitando o estilo de cada um. Recomendo demais! Virei cliente! 👏🏻👏' },
    { nome: 'Giovana Galindo', estrelas: 5, quando: 'há 7 meses',
      texto: 'O trabalho da Lê é maravilhoso! Eu adorei tudo: o resultado, atendimento e ambiente!' },
    { nome: 'Lurian Rocha', estrelas: 5, quando: 'há 3 anos',
      texto: 'Sou cliente há 6 anos, profissional excelente, sempre atende com muita simpatia, saio com as sobrancelhas bonitas e fora os altos papos kkkk confio e recomendo.' },
    { nome: 'Luciana M Munhoz', estrelas: 5, quando: 'há 2 anos',
      texto: 'Atendimento maravilhoso dessa thuca querida! Amo toda vez que vou renovar meu olhar, meu desenho de micro é Mara!\nE é claro, além de fazer terapia...kkkkk 😍🌹\nLê, é minha amiga do ❤️' },
    { nome: 'Priscila Brunetti', estrelas: 5, quando: 'há 3 anos',
      texto: 'tchuca maravilhosaaa amo seu trabalho , seu atendimento ❤️ voçê não é só uma ótima profissional mas também uma grande amiga.amo todos os procedimentos que ja fizemos 😊 comecei com o designer , fiz a coloração e também a micro 😍 sem falar dos horarios flexiveis 😘' }
  ],

  /* Somente fotos reais publicadas no perfil @lecamilomicro. */
  galeria: [
    { src: 'img/res2.webp', w: 1000, h: 784, alt: 'Sobrancelha com micropigmentação, vista de perto', legenda: 'Processos da micropigmentação' },
    { src: 'img/res1.webp', w: 1000, h: 1067, alt: 'Cliente sorrindo durante o processo de micropigmentação das sobrancelhas', legenda: 'Processos da micropigmentação' }
  ]
};
