// @ts-check
import { defineConfig } from 'astro/config';

// Publicado en Cloudflare Pages.
// Si el subdominio final es otro (ej. morezu-velas.pages.dev) o compran dominio propio, cambia `site`.
export default defineConfig({
  site: 'https://morezu.pages.dev',
});
