/* ==========================================================================
   SANTO CLOSET — dados do site
   Este é o único arquivo a editar para trocar peças, preços e contatos.
   ========================================================================== */

const CONFIG = {
  loja: 'Santo Closet',
  whatsapp: '5518997285887',            // WhatsApp Business oficial da loja
  whatsappTexto: '(18) 99728-5887',
  telefones: ['(18) 99792-3596', '(18) 99766-2496'],   // publicados na bio do Instagram
  instagram: 'osantocloset',
  endereco: 'Rua Dr. Gurgel, 226 – Sala 03 – Centro, Presidente Prudente – SP, 19010-020',
  mapsUrl: 'https://www.google.com/maps/place/Santo+Closet/@-22.122851,-51.3849161,17z/data=!4m6!3m5!1s0x9493f54a517aa659:0x351b9d2608f801e4!8m2!3d-22.122851!4d-51.3849161',
  horarioTexto: 'Das 9h às 18h',        // dias da semana: a confirmar com a loja
  google: { nota: '4,7' },
  tamanhos: ['38', '40', '42', '44'],   // "tamanhos do 38 ao 44" (bio do Instagram)
  regraReserva: 'Reserva somente mediante pagamento.',  // destaque "Compra online" do Instagram

  /* Enquanto as peças reais não forem cadastradas, o site mostra peças de EXEMPLO
     (fotos ilustrativas de banco de imagens, sem preço) e um aviso de prévia. Ao cadastrar as peças reais,
     apague os exemplos e mude para false. */
  previa: true
};

/* Categorias: id, nome e o desenho usado quando a peça ainda não tem foto */
const CATEGORIAS = [
  { id: 'vestidos',  nome: 'Vestidos',  forma: 'vestido' },
  { id: 'conjuntos', nome: 'Conjuntos', forma: 'conjunto' },
  { id: 'blusas',    nome: 'Blusas',    forma: 'blusa' },
  { id: 'calcas',    nome: 'Calças',    forma: 'calca' },
  { id: 'saias',     nome: 'Saias',     forma: 'saia' },
  { id: 'jaquetas',  nome: 'Jaquetas',  forma: 'jaqueta' }
];

/* Peças
   nome      — nome da peça
   cat       — id da categoria acima
   preco     — número (ex.: 159.90) ou null para "consulte o preço"
   tamanhos  — tamanhos disponíveis
   foto      — caminho da foto (ex.: 'img/pecas/vestido-azul.webp') ou null
   desc      — descrição curta (tecido, caimento, cor)
   novo      — true para aparecer com a etiqueta "Novo"
   exemplo   — true nas peças de demonstração (apagar ao cadastrar as reais) */
const PRODUTOS = [
  { nome: 'Vestido de festa em tule',  cat: 'vestidos',  preco: null, tamanhos: ['38','40','42','44'], foto: 'img/exemplos/vestido-tule.webp',   desc: 'Modelo exemplo: foto ilustrativa de banco de imagens (Pexels). Será trocada pelas peças reais da loja.', novo: true,  exemplo: true },
  { nome: 'Conjunto jeans blazer e saia', cat: 'conjuntos', preco: null, tamanhos: ['38','40','42','44'], foto: 'img/exemplos/conjunto-jeans.webp', desc: 'Modelo exemplo: foto ilustrativa de banco de imagens (Pexels). Será trocada pelas peças reais da loja.', novo: true,  exemplo: true },
  { nome: 'Blusa branca de babados',   cat: 'blusas',    preco: null, tamanhos: ['38','40','42','44'], foto: 'img/exemplos/blusa-babados.webp',  desc: 'Modelo exemplo: foto ilustrativa de banco de imagens (Pexels). Será trocada pelas peças reais da loja.', novo: false, exemplo: true },
  { nome: 'Saia longa',                cat: 'saias',     preco: null, tamanhos: ['38','40','42','44'], foto: 'img/exemplos/saia-longa.webp',     desc: 'Modelo exemplo: foto ilustrativa de banco de imagens (Pexels). Será trocada pelas peças reais da loja.', novo: true,  exemplo: true },
  { nome: 'Vestido de poá',            cat: 'vestidos',  preco: null, tamanhos: ['38','40','42','44'], foto: 'img/exemplos/vestido-poa.webp',    desc: 'Modelo exemplo: foto ilustrativa de banco de imagens (Pexels). Será trocada pelas peças reais da loja.', novo: false, exemplo: true },
  { nome: 'Jaqueta jeans',             cat: 'jaquetas',  preco: null, tamanhos: ['38','40','42','44'], foto: 'img/exemplos/jaqueta-jeans.webp',  desc: 'Modelo exemplo: foto ilustrativa de banco de imagens (Pexels). Será trocada pelas peças reais da loja.', novo: false, exemplo: true }
];
