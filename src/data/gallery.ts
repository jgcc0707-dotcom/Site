/**
 * Galeria editorial. Para usar fotos reais da Tramonti:
 *   1. coloque os arquivos em assets/photos/ e rode `npm run images`;
 *   2. troque a chave `image` abaixo pelo nome do arquivo (sem extensão).
 * O campo `illustrative` exibe a legenda "Imagem ilustrativa" até a foto ser substituída.
 */
export type GalleryCategory = 'pizzas' | 'ingredientes' | 'forno' | 'preparo' | 'ambiente';

export interface GalleryItem {
  image: string;
  alt: string;
  category: GalleryCategory;
  illustrative?: boolean;
}

export const galleryCategories: { id: GalleryCategory | 'todas'; label: string }[] = [
  { id: 'todas', label: 'Todas' },
  { id: 'pizzas', label: 'Pizzas' },
  { id: 'ingredientes', label: 'Ingredientes' },
  { id: 'forno', label: 'Forno a lenha' },
  { id: 'preparo', label: 'Preparação' },
  { id: 'ambiente', label: 'Ambiente' },
];

export const gallery: GalleryItem[] = [
  { image: 'hero-forno-a-lenha', alt: 'Pizza de borda alta e tostada diante do fogo do forno a lenha', category: 'forno', illustrative: true },
  { image: 'margherita-farinha', alt: 'Pizza com tomates e manjericão sobre bancada polvilhada de farinha', category: 'pizzas', illustrative: true },
  { image: 'massa-bolas', alt: 'Pizzaiolo segurando fatia sobre bolas de massa em descanso', category: 'preparo', illustrative: true },
  { image: 'tomates', alt: 'Tomates maduros e brilhantes em fundo escuro', category: 'ingredientes', illustrative: true },
  { image: 'pizza-borda-tostada', alt: 'Pizza com bordas marcadas pelo calor do forno', category: 'forno', illustrative: true },
  { image: 'pizza-folhas-burrata', alt: 'Pizza com folhas verdes e queijo fresco vista de cima', category: 'pizzas', illustrative: true },
  { image: 'azeite', alt: 'Garrafa de azeite e azeitonas em luz baixa', category: 'ingredientes', illustrative: true },
  { image: 'fatia-vapor', alt: 'Fatia de pizza soltando vapor ao ser servida', category: 'preparo', illustrative: true },
  { image: 'ambiente-noturno', alt: 'Salão com iluminação baixa e luminárias pendentes', category: 'ambiente', illustrative: true },
  { image: 'queijo-derretendo', alt: 'Fatia sendo puxada, com queijo derretido', category: 'pizzas', illustrative: true },
  { image: 'trigo-pao', alt: 'Espigas de trigo e pão rústico', category: 'ingredientes', illustrative: true },
  { image: 'pizza-fatiada-tabua', alt: 'Pizza fatiada sobre tábua de madeira com manjericão', category: 'pizzas', illustrative: true },
  { image: 'gorgonzola', alt: 'Pedaço de queijo gorgonzola', category: 'ingredientes', illustrative: true },
  { image: 'pizza-folhas-escura', alt: 'Pizza de massa fina com folhas em fundo escuro', category: 'pizzas', illustrative: true },
  { image: 'ambiente-salao', alt: 'Salão de restaurante com mesas de madeira', category: 'ambiente', illustrative: true },
  { image: 'margherita-detalhe', alt: 'Detalhe de pizza margherita com manjericão', category: 'pizzas', illustrative: true },
];
