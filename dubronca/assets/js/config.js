/* =====================================================================
   DU BRONCA BAR E BARBEARIA — CONFIGURAÇÃO DO SITE
   ---------------------------------------------------------------------
   Este é o ÚNICO arquivo que precisa ser editado para atualizar
   preços, profissionais, depoimentos e contatos.
   Campos vazios ("") ou listas vazias ([]) são tratados pelo site:
   nada inventado aparece para o visitante.
   ===================================================================== */
window.DUBRONCA = {
  nome: "Du Bronca Bar e Barbearia",
  whatsapp: "5521981547391",              // só números, com DDI + DDD
  whatsappExibicao: "(21) 98154-7391",
  instagram: "barbeariadubronca",
  endereco: {
    rua: "Rua Figueiredo de Magalhães, 581",
    bairro: "Copacabana",
    cidade: "Rio de Janeiro",
    uf: "RJ",
    cep: "22031-011"
  },
  // Horários usados no texto do site e nos horários sugeridos do agendamento.
  // dia: 0 = domingo, 1 = segunda ... 6 = sábado. null = fechado.
  horarios: {
    0: null,
    1: ["09:00", "21:00"],
    2: ["09:00", "21:00"],
    3: ["09:00", "21:00"],
    4: ["09:00", "21:00"],
    5: ["09:00", "21:00"],
    6: ["09:00", "20:00"]
  },
  intervaloAgendamentoMin: 30,

  /* SERVIÇOS -----------------------------------------------------------
     "id" liga o preço ao card do site (não altere o id).
     preco: texto livre, ex.: "R$ 60" ou "a partir de R$ 40".
     Deixe "" para exibir "Consulte".                                    */
  servicos: [
    { id: "corte",       nome: "Corte masculino",        preco: "" },
    { id: "degrade",     nome: "Degradê (fade)",         preco: "" },
    { id: "barba",       nome: "Barba",                  preco: "" },
    { id: "acabamento",  nome: "Acabamento (pezinho)",   preco: "" },
    { id: "design",      nome: "Design de cabelo",       preco: "" },
    { id: "cuidados",    nome: "Cuidados masculinos",    preco: "" },
    { id: "combo",       nome: "Corte + barba",          preco: "" }
  ],

  /* PROFISSIONAIS ------------------------------------------------------
     Exemplo de item:
     { nome: "Nome do barbeiro", foto: "assets/img/equipe-nome.webp",
       especialidades: ["Degradê", "Barba"], bio: "Apresentação curta." }
     Com a lista vazia, o site mostra um convite para conhecer a equipe
     no Instagram (destaque "Profissionais").                            */
  profissionais: [],

  /* DEPOIMENTOS --------------------------------------------------------
     Use apenas avaliações reais, com autorização do cliente.
     { nome: "Cliente", texto: "…", nota: 5, origem: "Google" }
     Com a lista vazia, o site mostra os links para as avaliações reais
     no Google e no Instagram (destaque "Clientes").                     */
  depoimentos: []
};
