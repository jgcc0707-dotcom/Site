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
  localizacao: 'Centro · Presidente Prudente – SP',
  /* Endereço e mapa exatamente como no site publicado no Lovable (não alterar o mapa). */
  endereco: { rua: 'R. Barão do Rio Branco, 481', complemento: 'fundos', bairro: 'Centro', cidade: 'Presidente Prudente', uf: 'SP', cep: '19010-000' },
  mapaEmbed: 'https://www.google.com/maps?q=L%C3%AA%20Camilo%20Design%20e%20Micropigmenta%C3%A7%C3%A3o%2C%20R.%20Bar%C3%A3o%20do%20Rio%20Branco%2C%20481%2C%20Presidente%20Prudente%20-%20SP&output=embed',
  mapaLink: 'https://www.google.com/maps/search/?api=1&query=L%C3%AA%20Camilo%20Design%20e%20Micropigmenta%C3%A7%C3%A3o%2C%20R.%20Bar%C3%A3o%20do%20Rio%20Branco%2C%20481%2C%20Presidente%20Prudente',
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
    { id: 'design', grupo: 'Sobrancelhas', nome: 'Design de sobrancelhas', preco: 60, icone: 'brow', destaque: true, foto: 'img/cliente-resultado.webp', fotoM: 'img/cliente-resultado-720.webp',
      desc: 'Desenho e modelagem das sobrancelhas de acordo com os traços do seu rosto.' },
    { id: 'micro', grupo: 'Sobrancelhas', nome: 'Micropigmentação', preco: 700, icone: 'pen', destaque: true, foto: 'img/sobrancelha-resultado.webp', fotoM: 'img/sobrancelha-resultado-720.webp',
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
    { src: 'img/res2.webp', w: 1000, h: 784, alt: 'Sobrancelha com micropigmentação, vista de perto', legenda: 'Micropigmentação' },
    { src: 'img/sobrancelha-resultado.webp', m: 'img/sobrancelha-resultado-720.webp', w: 1440, h: 1024, alt: 'Close de sobrancelha com fios definidos', legenda: 'Design com fios definidos' },
    { src: 'img/res1.webp', w: 1000, h: 1067, alt: 'Cliente sorrindo após a micropigmentação das sobrancelhas', legenda: 'Resultado natural' },
    { src: 'img/cliente-resultado.webp', m: 'img/cliente-resultado-720.webp', w: 1200, h: 1612, alt: 'Cliente sorrindo após o design de sobrancelhas', legenda: 'Design de sobrancelhas' },
    { src: 'img/cliente-espelho.webp', m: 'img/cliente-espelho-720.webp', w: 1440, h: 1260, alt: 'Cliente conferindo o resultado no espelho', legenda: 'Conferindo o resultado' }
  ],
  espaco: [
    { src: 'img/espaco-alessandra.webp', m: 'img/espaco-alessandra-720.webp', w: 1200, h: 1280, alt: 'Alessandra na sala de atendimento, com ring light e cadeira', legenda: 'Sala de atendimento' },
    { src: 'img/cliente-maca.webp', m: 'img/cliente-maca-720.webp', w: 1200, h: 1320, alt: 'Cliente deitada na maca durante o atendimento', legenda: 'Maca de atendimento' },
    { src: 'img/alessandra.webp', w: 800, h: 797, alt: 'Alessandra no espaço, com a cadeira de atendimento ao fundo', legenda: 'Ambiente acolhedor' }
  ]
};
