import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';
import { claves } from './data/categorias';

// Cada vela es un archivo .md en src/content/productos/.
// Para agregar una vela nueva: copia uno de esos archivos, cambia los datos y pon sus fotos en src/assets/productos/.
const productos = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/productos' }),
  schema: ({ image }) =>
    z.object({
      nombre: z.string(),
      descripcion: z.string(),
      categoria: z.enum(claves).default('virgenes'), // navidad | virgenes | regalos (ver src/data/categorias.ts)
      precio: z.string(),               // texto tal cual se muestra, ej. "$42.000" o "$8.000 c/u"
      nota: z.string().optional(),      // línea pequeña en negrita, ej. "Se venden por unidad."
      medidas: z.string().optional(),   // opcional, ej. "10 × 9 cm". Si no se pone, no aparece nada.
      imagenes: z.array(image()).min(1),
      mensaje: z.string().optional(),   // mensaje de WhatsApp; si no hay, se arma con el nombre
      orden: z.number(),
      visible: z.boolean().default(true),
    }),
});

export const collections = { productos };
