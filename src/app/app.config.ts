import { IMAGE_CONFIG, IMAGE_LOADER, ImageLoaderConfig } from '@angular/common';
import { ApplicationConfig, provideBrowserGlobalErrorListeners } from '@angular/core';
import { provideClientHydration, withEventReplay, withIncrementalHydration } from '@angular/platform-browser';
import { provideRouter, withInMemoryScrolling } from '@angular/router';

import { routes } from './app.routes';

/** Larguras geradas por scripts/optimize-images.mjs. */
export const IMAGE_WIDTHS = [480, 768, 1080];

/**
 * `ngSrc="hero-portrait"` → `/images/hero-portrait-<largura>.webp`.
 * Caminhos absolutos (ex.: '/procedimentos/...') passam direto.
 */
export function imageLoader(config: ImageLoaderConfig): string {
  if (config.src.startsWith('/')) return config.src;
  const requested = config.width ?? IMAGE_WIDTHS[IMAGE_WIDTHS.length - 1];
  const width = IMAGE_WIDTHS.find((w) => w >= requested) ?? IMAGE_WIDTHS[IMAGE_WIDTHS.length - 1];
  return `/images/${config.src}-${width}.webp`;
}

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideRouter(routes, withInMemoryScrolling({ scrollPositionRestoration: 'top' })),
    provideClientHydration(withEventReplay(), withIncrementalHydration()),
    { provide: IMAGE_LOADER, useValue: imageLoader },
    { provide: IMAGE_CONFIG, useValue: { breakpoints: IMAGE_WIDTHS, placeholderResolution: 40 } },
  ],
};
