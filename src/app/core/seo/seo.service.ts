import { DOCUMENT } from '@angular/common';
import { Injectable, inject } from '@angular/core';
import { Meta, Title } from '@angular/platform-browser';
import { site } from '../data/site-content';

export interface PageSeo {
  title: string;
  description: string;
  /** Caminho a partir da raiz, ex.: '/' ou '/politica-de-privacidade'. */
  path: string;
  robots?: string;
}

/**
 * Title, meta description, canonical, Open Graph, Twitter Card e JSON-LD.
 * Funciona no SSR: as tags saem no HTML pré-renderizado.
 */
@Injectable({ providedIn: 'root' })
export class SeoService {
  private readonly title = inject(Title);
  private readonly meta = inject(Meta);
  private readonly document = inject(DOCUMENT);

  update(page: PageSeo): void {
    const absoluteUrl = site.url ? `${site.url}${page.path === '/' ? '/' : page.path}` : null;
    const image = site.url ? `${site.url}${site.ogImage}` : site.ogImage;

    this.title.setTitle(page.title);
    this.setName('description', page.description);
    this.setName('robots', page.robots ?? 'index, follow, max-image-preview:large');
    this.setName('theme-color', site.themeColor);

    this.setProperty('og:type', 'website');
    this.setProperty('og:locale', 'pt_BR');
    this.setProperty('og:site_name', 'Drª. Victoria Da Rocha');
    this.setProperty('og:title', page.title);
    this.setProperty('og:description', page.description);
    this.setProperty('og:image', image);
    this.setProperty('og:image:width', '1200');
    this.setProperty('og:image:height', '630');
    this.setProperty('og:image:alt', site.ogImageAlt);
    if (absoluteUrl) this.setProperty('og:url', absoluteUrl);

    this.setName('twitter:card', 'summary_large_image');
    this.setName('twitter:title', page.title);
    this.setName('twitter:description', page.description);
    this.setName('twitter:image', image);

    this.setCanonical(absoluteUrl);
  }

  /** Substitui o bloco JSON-LD identificado por `id`. */
  setJsonLd(id: string, data: object | null): void {
    const head = this.document.head;
    const existing = head.querySelector(`script[data-jsonld="${id}"]`);
    existing?.remove();
    if (!data) return;

    const script = this.document.createElement('script');
    script.setAttribute('type', 'application/ld+json');
    script.setAttribute('data-jsonld', id);
    // escapa "<" para não fechar a tag script dentro do JSON
    script.textContent = JSON.stringify(data).replace(/</g, '\\u003c');
    head.appendChild(script);
  }

  private setName(name: string, content: string): void {
    this.meta.updateTag({ name, content });
  }

  private setProperty(property: string, content: string): void {
    this.meta.updateTag({ property, content });
  }

  private setCanonical(url: string | null): void {
    let link = this.document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!url) {
      link?.remove();
      return;
    }
    if (!link) {
      link = this.document.createElement('link');
      link.setAttribute('rel', 'canonical');
      this.document.head.appendChild(link);
    }
    link.setAttribute('href', url);
  }
}
