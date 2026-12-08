/* Dados da clínica — conferidos em:
   · Instagram @dra.soniarego (bio, contadores e destaques, captura de tela enviada pelo cliente)
   · linktr.ee/drasoniarego (WhatsApp, Clube VIP, link do endereço no Google Maps)
   · Perfil da empresa no Google (horários, Pix, estacionamento — captura de tela)
   · Facebook "Estética Sonia Rego" (endereço com sala, formação no IBMR – Barra da Tijuca)
   · sparenatafranca.com · Encontre sua terapeuta (técnicas: drenagem e modeladora; e-mail)
   Nada aqui foi inventado: o que não foi confirmado ficou de fora. */
window.SITE = {
  nome: 'Dra. Sonia Rego',
  clinica: 'Estética Sonia Rego',
  whatsapp: '5521972051575',
  whatsappFmt: '(21) 97205-1575',
  agendaLink: 'https://wa.me/message/CRMPV53SZ2EWH1',
  clubeVip: 'https://chat.whatsapp.com/CvczLDHk1Q34rpN7zXfHZV',
  instagram: 'https://www.instagram.com/dra.soniarego/',
  email: 'rego.sonia@hotmail.com',
  endereco: 'Rua Victor Civita, 66 · Ed. 4, sala 320',
  bairro: 'Barra Olímpica · Barra da Tijuca, Rio de Janeiro – RJ',
  rota: 'https://www.google.com/maps/dir/?api=1&destination=-22.9745524,-43.3675388',
  waze: 'https://waze.com/ul?ll=-22.9745524,-43.3675388&navigate=yes',
  uber: 'https://m.uber.com/ul/?action=setPickup&pickup=my_location&dropoff%5Blatitude%5D=-22.9745524&dropoff%5Blongitude%5D=-43.3675388&dropoff%5Bnickname%5D=Est%C3%A9tica%20Sonia%20Rego',
  mapa: 'https://www.google.com/maps?q=-22.9745524,-43.3675388&z=18&t=k&output=embed',
  google: 'https://www.google.com/maps/search/?api=1&query=Biomedicina%20Est%C3%A9tica%20Dra.%20Sonia%20Rego%2C%20Rua%20Victor%20Civita%2C%2066',
  notaGoogle: '5,0',
  /* Comentários reais do Google, copiados como estão (nome abreviado, nota, quando, texto).
     Fica vazio até a clínica enviar: o site não inventa depoimentos.
     Exemplo de formato: { nome: 'Ana P.', nota: 5, quando: 'há 2 meses', texto: '...' } */
  avaliacoes: [],
  mensagemPadrao: 'Olá, Dra. Sonia! Vim pelo site e gostaria de agendar uma avaliação.',
  /* 0 = domingo … 6 = sábado; [abre, fecha] em horas */
  horarios: [null, [9, 18], [9, 18], [9, 18], [9, 18], [9, 18], [9, 14]],
  /* Aparece embaixo do preço, quando houver preço preenchido. */
  precoNota: 'Valor de referência. O plano e o valor final são definidos na avaliação.',
  /* TRATAMENTOS — aguardando confirmação da clínica.
     Campos opcionais (só aparecem no site se forem preenchidos):
       preco:   'R$ 000'          (aparece como "A partir de R$ 000")
       duracao: '60 min'
       sessoes: '4 a 6, com intervalo de 15 dias'
     ativo: false  → o tratamento fica guardado aqui, mas não aparece no site.
     Os itens com ativo:false vieram do perfil da Dra. no site do SPA Renata França;
     é só confirmar com ela e trocar para ativo: true. */
  tratamentos: [
    { id: 'lifting', nome: 'Lifting facial sem cirurgia', tag: 'Protocolo exclusivo',
      desc: 'O protocolo exclusivo da Dra. Sonia Rego para rejuvenescer o rosto sem cirurgia e com naturalidade.' },
    { id: 'harmonizacao', nome: 'Harmonização facial', tag: 'Rosto',
      desc: 'Planejamento individual para valorizar os traços, com resultado natural e sem exageros.' },
    { id: 'bioestimulador', nome: 'Bioestimulador de colágeno', tag: 'Rosto',
      desc: 'Estimula a produção natural de colágeno, com melhora gradual da firmeza e da qualidade da pele.' },
    { id: 'drenagem', nome: 'Drenagem linfática · Método Renata França', tag: 'Corpo',
      desc: 'A Dra. Sonia é terapeuta habilitada pelo Método Renata França.' },
    { id: 'modeladora', nome: 'Modeladora · Método Renata França', tag: 'Corpo',
      desc: 'Técnica modeladora do Método Renata França, aplicada por terapeuta habilitada.' },
    { id: 'avancada', nome: 'Estética avançada', tag: 'Rosto e corpo',
      desc: 'Biomedicina estética para rosto e corpo. Na avaliação, a Dra. indica o melhor caminho para você.' },

    /* — a confirmar (não aparecem no site enquanto ativo: false) — */
    { id: 'microagulhamento', ativo: false, nome: 'Microagulhamento elétrico', tag: 'Rosto',
      desc: 'Texto a confirmar com a Dra.' },
    { id: 'intradermo', ativo: false, nome: 'Intradermoterapia pressurizada', tag: 'Rosto e corpo',
      desc: 'Texto a confirmar com a Dra.' },
    { id: 'tecar', ativo: false, nome: 'Tecarterapia · radiofrequência', tag: 'Rosto e corpo',
      desc: 'Texto a confirmar com a Dra.' },
    { id: 'fotobio', ativo: false, nome: 'Fotobiomodulação', tag: 'Rosto e corpo',
      desc: 'Texto a confirmar com a Dra.' }
  ]
};
