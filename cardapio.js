/* =====================================================================
   ALECRIN DOCES GOURMET — DADOS DO CARDÁPIO
   ---------------------------------------------------------------------
   Este é o ÚNICO arquivo que precisa ser editado para atualizar o
   cardápio (ou use a página "editor.html").

   PRODUTO
     nome       → nome do produto
     descricao  → descrição curta e apetitosa
     tamanho    → tamanho, peso, rendimento ou quantidade (opcional)
     preco      → preço, ex.: "89,90" (sem "R$"). Vazio = "Sob consulta"
     selo       → etiqueta opcional, ex.: "Mais pedido". Produtos com
                  selo também aparecem em "Destaques".
     foto       → caminho da foto, ex.: "img/produtos/bolo.jpg"
     tags       → (opcional) etiquetas, ex.: ["Sem glúten", "Vegano"]
     opcoes     → (opcional) tamanhos/variações com preço próprio:
                  opcoes: [
                    { nome: "P · 15 fatias", preco: "00,00" },
                    { nome: "M · 25 fatias", preco: "00,00" }
                  ]
                  Quando houver opções, o cliente escolhe uma antes de
                  adicionar à sacola e o card mostra "a partir de".

   Produtos com o nome em branco aparecem como ESPAÇO RESERVADO
   enquanto "modoModelo" for true. Com o cardápio pronto, mude para
   false: espaços vazios somem e categorias vazias mostram
   "Consultar pelo WhatsApp".
   ===================================================================== */

window.CARDAPIO = {
  modoModelo: true,

  whatsapp: "5518996638658",              // só números, com 55 + DDD
  whatsappExibicao: "(18) 99663-8658",
  instagram: "alecrindocesgourmets",
  cidade: "Presidente Prudente – SP",

  /* Informações da loja. Deixe "" para não exibir. */
  horario: "",          // ex.: "Ter a sáb · 9h às 18h"
  antecedencia: "",     // ex.: "Encomendas com 2 dias de antecedência"
  taxaEntrega: "",      // ex.: "R$ 8,00" — vazio = "a combinar"
  pedidoMinimo: "",     // ex.: "50,00" — vazio = sem mínimo
  formasPagamento: [],  // ex.: ["Pix", "Cartão", "Dinheiro"] — vazio = não pergunta

  /* Horários por dia, no formato "09:00-18:00". Dia vazio = fechado.
     Com pelo menos um dia preenchido, o cardápio mostra "Aberto agora /
     Fechado" e não deixa o cliente escolher um dia fechado para entrega. */
  horarios: { dom: "", seg: "", ter: "", qua: "", qui: "", sex: "", sab: "" },

  antecedenciaDias: 0,  // dias mínimos entre o pedido e a entrega (0 = mesmo dia)
  linkCardapio: "",     // link público deste cardápio — ativa o botão "Compartilhar"
  encomendaPersonalizada: true, // mostra o formulário de encomenda para festas

  categorias: [
    {
      id: "bolos-artesanais",
      titulo: "Bolos Artesanais",
      chamada: "Feitos à mão, com ingredientes selecionados e o carinho de sempre.",
      capa: "img/bolos-artesanais.jpg",
      produtos: [
        { nome: "", descricao: "", tamanho: "", preco: "", selo: "", foto: "" },
        { nome: "", descricao: "", tamanho: "", preco: "", selo: "", foto: "" }
      ]
    },
    {
      id: "bolos-recheados",
      titulo: "Bolos Recheados",
      chamada: "Camadas generosas de recheio para quem ama um bolo caprichado.",
      capa: "img/bolos-recheados.jpg",
      produtos: [
        { nome: "", descricao: "", tamanho: "", preco: "", selo: "", foto: "" },
        { nome: "", descricao: "", tamanho: "", preco: "", selo: "", foto: "" }
      ]
    },
    {
      id: "bolos-aniversario",
      titulo: "Bolos de Aniversário",
      chamada: "O protagonista da sua festa, pensado para celebrar cada detalhe.",
      capa: "img/bolos-aniversario.jpg",
      produtos: [
        { nome: "", descricao: "", tamanho: "", preco: "", selo: "", foto: "" },
        { nome: "", descricao: "", tamanho: "", preco: "", selo: "", foto: "" }
      ]
    },
    {
      id: "doces-gourmet",
      titulo: "Doces Gourmet",
      chamada: "Pequenas delícias, feitas uma a uma, para encantar.",
      capa: "img/doces-gourmet.jpg",
      produtos: [
        { nome: "", descricao: "", tamanho: "", preco: "", selo: "", foto: "" },
        { nome: "", descricao: "", tamanho: "", preco: "", selo: "", foto: "" }
      ]
    },
    {
      id: "sobremesas",
      titulo: "Sobremesas",
      chamada: "Aquele final doce que todo momento especial merece.",
      capa: "img/sobremesas.jpg",
      produtos: [
        { nome: "", descricao: "", tamanho: "", preco: "", selo: "", foto: "" },
        { nome: "", descricao: "", tamanho: "", preco: "", selo: "", foto: "" }
      ]
    },
    {
      id: "kits",
      titulo: "Kits e Encomendas Especiais",
      chamada: "Presentes, datas comemorativas e pedidos sob medida para você.",
      capa: "img/kits.jpg",
      produtos: [
        { nome: "", descricao: "", tamanho: "", preco: "", selo: "", foto: "" },
        { nome: "", descricao: "", tamanho: "", preco: "", selo: "", foto: "" }
      ]
    }
  ]
};
