# MOREZU – Catálogo web (Astro)

Réplica en Astro del catálogo que estaba en Canva, sin backend. Los pedidos llegan por WhatsApp.

## Correr en local

```bash
npm install
npm run dev      # http://localhost:4321
```

## Publicar (gratis)

```bash
npm run build    # genera la carpeta dist/
```

- **Netlify:** arrastra la carpeta `dist/` a https://app.netlify.com/drop, o conecta el repo (build: `npm run build`, publish: `dist`).
- **Vercel / Cloudflare Pages:** conecta el repo. Detectan Astro solos.

Después cambia `site` en `astro.config.mjs` por la URL final.

## Cómo editar

| Quiero… | Archivo |
|---|---|
| Cambiar precio, nombre o descripción de una vela | `src/content/productos/*.md` |
| Agregar una vela | Copia un `.md` de `src/content/productos/`, cambia los datos y el `orden`, y pon las fotos en `src/assets/productos/` |
| Cambiar la categoría (filtros de arriba) | Línea `categoria:` del `.md`: `navidad`, `virgenes` o `regalos` |
| Crear una categoría nueva | `src/data/categorias.ts` |
| Textos de "Quiénes somos" | `src/data/nosotros.ts` |
| Agregar medidas | Agrega `medidas: 10 × 9 cm` en el `.md` |
| Ocultar una vela sin borrarla | Agrega `visible: false` en su `.md` |
| Cambiar WhatsApp o Instagram | `src/data/site.ts` |
| Colores y tipografías | Variables al inicio de `src/styles/global.css` |
| Textos de portada, personalizados o contacto | `src/components/*.astro` |

La primera foto de `imagenes:` es la principal; las demás salen como miniaturas.

Las fotos se optimizan solas al compilar (`astro:assets`), así que se pueden poner tal cual salen del celular.
