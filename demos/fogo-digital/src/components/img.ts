/** Caminho de imagem respeitando a base do build. */
export const img = (file: string) => `${import.meta.env.BASE_URL}img/${file}`;
