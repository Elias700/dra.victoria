import { RenderMode, ServerRoute } from '@angular/ssr';

/** Todas as rotas são pré-renderizadas no build (SEO). */
export const serverRoutes: ServerRoute[] = [
  { path: '', renderMode: RenderMode.Prerender },
  { path: 'politica-de-privacidade', renderMode: RenderMode.Prerender },
  { path: '**', renderMode: RenderMode.Server },
];
