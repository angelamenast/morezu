// Categorías del catálogo. Son los botones de filtro que aparecen arriba de las velas.
// Para crear una nueva: agrégala aquí (clave: 'Nombre visible') y úsala en el .md con `categoria: clave`.
export const categorias = {
  navidad: 'Navidad',
  virgenes: 'Vírgenes',
  regalos: 'Regalos y eventos',
} as const;

export type Categoria = keyof typeof categorias;
export const claves = Object.keys(categorias) as [Categoria, ...Categoria[]];
