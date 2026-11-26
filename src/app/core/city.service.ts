import { isPlatformBrowser } from '@angular/common';
import { Injectable, PLATFORM_ID, computed, inject, signal } from '@angular/core';
import { CityId, locations } from './data/site-content';

const STORAGE_KEY = 'dvr-city';

/** Cidade escolhida pela pessoa (header, atendimento, contato e WhatsApp compartilham). */
@Injectable({ providedIn: 'root' })
export class CityService {
  private readonly isBrowser = isPlatformBrowser(inject(PLATFORM_ID));
  private readonly selectedId = signal<CityId>('salvador');

  readonly city = this.selectedId.asReadonly();
  readonly location = computed(() => locations.find((l) => l.id === this.selectedId()) ?? locations[0]);

  constructor() {
    if (!this.isBrowser) return;
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved === 'salvador' || saved === 'brasilia') this.selectedId.set(saved);
    } catch {
      // armazenamento indisponível: mantém o padrão
    }
  }

  select(id: CityId): void {
    this.selectedId.set(id);
    if (!this.isBrowser) return;
    try {
      localStorage.setItem(STORAGE_KEY, id);
    } catch {
      // ignorado
    }
  }
}
