/** CARDÁPIO DEMONSTRATIVO — nomes genéricos e preços placeholder (R$ 00,00). */
export type Category = 'entradas' | 'pratos' | 'massas' | 'sobremesas' | 'bebidas';

export const categories: { id: Category; label: string }[] = [
  { id: 'entradas', label: 'Entradas' },
  { id: 'pratos', label: 'Pratos principais' },
  { id: 'massas', label: 'Massas' },
  { id: 'sobremesas', label: 'Sobremesas' },
  { id: 'bebidas', label: 'Bebidas' },
];

export interface Dish {
  id: string;
  category: Category;
  name: string;
  description: string;
  price: string;
  image: string;
}

const P = 'R$ 00,00';

export const menu: Dish[] = [
  { id: 'e1', category: 'entradas', name: 'Entrada da casa', description: 'Prato demonstrativo: queijo fresco, ovo, folhas e pão rústico.', price: P, image: 'entrada-burrata.webp' },
  { id: 'e2', category: 'entradas', name: 'Salada da estação', description: 'Prato demonstrativo: folhas, queijo, frutas e castanhas.', price: P, image: 'entrada-salada.webp' },
  { id: 'e3', category: 'entradas', name: 'Tábua de queijos', description: 'Prato demonstrativo: seleção de queijos para compartilhar.', price: P, image: 'gorgonzola-960.webp' },
  { id: 'p1', category: 'pratos', name: 'Corte grelhado', description: 'Prato demonstrativo: carne na brasa com batatas rústicas.', price: P, image: 'prato-carne.webp' },
  { id: 'p2', category: 'pratos', name: 'Arroz da casa', description: 'Prato demonstrativo: arroz de panela com frutos do mar.', price: P, image: 'prato-paella.webp' },
  { id: 'p3', category: 'pratos', name: 'Peixe do dia', description: 'Prato demonstrativo: filé selado com legumes.', price: P, image: 'prato-salmao.webp' },
  { id: 'p4', category: 'pratos', name: 'Pizza de forno', description: 'Prato demonstrativo: massa leve, borda tostada.', price: P, image: 'pizza-borda-tostada-960.webp' },
  { id: 'm1', category: 'massas', name: 'Tagliatelle', description: 'Prato demonstrativo: massa longa com molho encorpado.', price: P, image: 'massa-tagliatelle.webp' },
  { id: 'm2', category: 'massas', name: 'Penne ao sugo', description: 'Prato demonstrativo: molho de tomate e ervas.', price: P, image: 'massa-penne.webp' },
  { id: 'm3', category: 'massas', name: 'Spaghetti pomodoro', description: 'Prato demonstrativo: tomate, manjericão e azeite.', price: P, image: 'massa-spaghetti.webp' },
  { id: 's1', category: 'sobremesas', name: 'Bolo de chocolate', description: 'Sobremesa demonstrativa: camadas de chocolate.', price: P, image: 'sobremesa-bolo.webp' },
  { id: 's2', category: 'sobremesas', name: 'Chocolate da casa', description: 'Sobremesa demonstrativa: chocolate e castanhas.', price: P, image: 'sobremesa-chocolate.webp' },
  { id: 'b1', category: 'bebidas', name: 'Drink vermelho', description: 'Bebida demonstrativa: frutas vermelhas e cítricos.', price: P, image: 'bebida-drink-vermelho.webp' },
  { id: 'b2', category: 'bebidas', name: 'Chá gelado', description: 'Bebida demonstrativa: limão e hortelã.', price: P, image: 'bebida-cha-gelado.webp' },
  { id: 'b3', category: 'bebidas', name: 'Suco natural', description: 'Bebida demonstrativa: fruta da estação.', price: P, image: 'bebida-suco-laranja.webp' },
  { id: 'b4', category: 'bebidas', name: 'Taça de vinho', description: 'Bebida demonstrativa: consulte a carta.', price: P, image: 'bebida-vinho.webp' },
];

export const gallery: { image: string; alt: string }[] = [
  { image: 'ambiente-chef.webp', alt: 'Chef na cozinha com chamas na frigideira' },
  { image: 'massa-tagliatelle.webp', alt: 'Massa longa com molho' },
  { image: 'prato-carne.webp', alt: 'Corte de carne grelhado com batatas' },
  { image: 'ambiente-mesa.webp', alt: 'Mesa posta em salão com taças' },
  { image: 'queijo-derretendo-960.webp', alt: 'Fatia com queijo derretido' },
  { image: 'sobremesa-bolo.webp', alt: 'Bolo de chocolate em camadas' },
  { image: 'bebida-drink-vermelho.webp', alt: 'Drinks vermelhos com cítricos' },
  { image: 'ambiente-noturno-960.webp', alt: 'Salão com iluminação baixa' },
  { image: 'massa-prato-branco.webp', alt: 'Spaghetti empratado com molho' },
];

/** Depoimentos ILUSTRATIVOS — não são avaliações reais. */
export const testimonials = [
  { name: 'Cliente A', text: 'Exemplo de depoimento: o ambiente e o atendimento fazem a noite valer a pena.' },
  { name: 'Cliente B', text: 'Exemplo de depoimento: pratos bem servidos e muito saborosos.' },
  { name: 'Cliente C', text: 'Exemplo de depoimento: virou o nosso lugar para comemorar.' },
  { name: 'Cliente D', text: 'Exemplo de depoimento: a sobremesa sozinha já valeria a visita.' },
  { name: 'Cliente E', text: 'Exemplo de depoimento: pedido rápido pelo WhatsApp e tudo chegou perfeito.' },
  { name: 'Cliente F', text: 'Exemplo de depoimento: drinks criativos e equipe atenciosa.' },
];
