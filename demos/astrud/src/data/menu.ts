/** Conteúdo transcrito do cardápio oficial do Astrud (PDF enviado). */

export const happyWine = {
  title: 'Happy Wine',
  headline: '3 horas de vinho à vontade',
  wines: ['Tinto', 'Branco', 'Rosé'],
  summary: ['3 horas', '10 fingers', 'Prato principal', 'Sobremesa', 'Vinho à vontade'],
  stages: [
    {
      step: '1ª etapa',
      title: '6 fingers frios',
      items: ['Panacota salgada', 'Bombom de ricota', 'Bruschetta de tomate seco', 'Shot de frios', 'Canapé de guacamole', 'Aperitivo de salmão e pepino'],
      phrase: 'Pequenos sabores, grandes momentos',
    },
    {
      step: '2ª etapa',
      title: '4 fingers quentes',
      items: ['Bruschetta de linguiça', 'Tortinha de frango', 'Stick de frango', 'Quibe recheado com coalhada'],
      phrase: 'Sabores que aquecem a conversa',
    },
    {
      step: '3ª etapa',
      title: 'Prato principal',
      intro: 'Escolha uma opção:',
      items: ['Espaguete à Carbonara', 'Espaguete ao Sugo'],
      choice: true,
    },
    {
      step: '4ª etapa',
      title: 'Sobremesa',
      items: ['Creme de chocolate com geleia de frutas vermelhas'],
      phrase: 'O final perfeito para uma noite especial',
    },
  ],
  prices: [
    { label: 'Mulher', price: 110, detail: 'Vinho à vontade + fingers' },
    { label: 'Homem', price: 120, detail: 'Vinho à vontade + fingers' },
    { label: 'Sem vinho', price: 79, detail: 'Fingers + demais bebidas cobradas à parte' },
  ],
  rules: [
    'O Happy Wine é servido em 4 etapas.',
    'Os fingers são servidos uma vez por pessoa, sem repetição.',
    'O prato principal e a sobremesa são individuais.',
    'Os vinhos tinto, branco e rosé ficam à vontade durante as 3 horas do Happy Wine.',
    'Nossa produção é diária e artesanal. Por isso, alguns fingers podem variar de acordo com a disponibilidade dos ingredientes.',
  ],
};

export const aLaCarte = {
  dishes: [
    { name: 'Espaguete de salmão e molho branco', price: 67 },
    { name: 'Espaguete Carbonara', price: 57 },
    { name: 'Risoto de abóbora e gorgonzola', price: 57 },
    { name: 'Risoto de salmão', price: 67 },
  ],
  sides: [{ name: 'Taça de vinho avulsa', price: 20 }],
};

export const celebration = {
  occasions: ['Receber em casa', 'Inauguração', 'Noivado', 'Aniversário', 'Casamento', 'Evento corporativo', 'Coffee break', 'Brunch'],
  text: 'Conheça nossa linha Astrud Celebration: fingers, comidinhas e menus personalizados. Fale com a gente, fazemos o cardápio de acordo com a necessidade de seu evento.',
};

export const space = {
  headline: 'Faça seu aniversário aqui em nosso salão.',
  capacity: 40,
  text: 'Reserve nosso espaço, realizamos eventos para até 40 pessoas.',
  extra: 'Disponibilizamos comandas para pagamentos individuais.',
};

export const tpm = {
  title: 'TPM',
  subtitle: 'Terça para Mulheres',
  text: 'Participe do pioneiro projeto TPM, terça para Mulheres, recepcionadas pela chef Simone Alessi, sempre um evento com temas sobre o universo feminino.',
};
