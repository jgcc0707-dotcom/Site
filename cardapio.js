/* =====================================================================
   ALECRIN DOCES GOURMET — DADOS DO CARDÁPIO
   ---------------------------------------------------------------------
   Este é o ÚNICO arquivo que precisa ser editado para atualizar o
   cardápio. Você também pode usar a página "editor.html" para preencher
   tudo por formulário e baixar este arquivo pronto.

   Cada produto tem:
     nome       → nome do produto
     descricao  → descrição curta e apetitosa
     tamanho    → tamanho, peso, rendimento ou quantidade (opcional)
     preco      → preço, ex.: "89,90"  (sem o "R$")
     selo       → etiqueta opcional, ex.: "Mais pedido", "Novidade"
     foto       → caminho da foto, ex.: "img/produtos/bolo-ninho.jpg"
                  (deixe "" para usar a moldura padrão da marca)

   Produtos com o nome em branco aparecem como ESPAÇO RESERVADO
   enquanto "modoModelo" estiver true. Quando o cardápio estiver
   preenchido, mude "modoModelo" para false: os espaços vazios somem
   e categorias sem produtos mostram "Consulte pelo WhatsApp".
   ===================================================================== */

window.CARDAPIO = {
  modoModelo: true,

  whatsapp: "5518996638658",            // só números, com 55 + DDD
  whatsappExibicao: "(18) 99663-8658",
  instagram: "alecrindocesgourmets",
  cidade: "Presidente Prudente – SP",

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
