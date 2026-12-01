// Middleware Astro (build statique et serveur de dev) : applique la typographie française au HTML de chaque page.
// À ne pas confondre avec middleware.ts à la racine du dépôt (protection par mot de passe sur Vercel).
import { defineMiddleware } from 'astro:middleware';
import { frenchTypo } from './lib/typo-fr.js';

export const onRequest = defineMiddleware(async (_context, next) => {
  const response = await next();
  if (!(response.headers.get('content-type') ?? '').includes('text/html')) return response;
  const html = frenchTypo(await response.text());
  const headers = new Headers(response.headers);
  headers.delete('content-length');
  return new Response(html, { status: response.status, statusText: response.statusText, headers });
});
