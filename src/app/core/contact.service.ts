import { Injectable } from '@angular/core';
import { CityId, site } from './data/site-content';

export interface ContactRequest {
  name: string;
  phone: string;
  city: CityId;
  interest: string;
  period: string;
  consent: true;
}

export class ContactNotConfiguredError extends Error {
  constructor() {
    super('Endpoint do formulário ainda não configurado.');
  }
}

/**
 * Envio do formulário desacoplado da UI.
 * TODO: definir o endpoint (ex.: Formspree, função serverless ou CRM) em site.contactEndpoint.
 * Só são enviados os campos mínimos — nada de fotos ou histórico clínico (LGPD).
 */
@Injectable({ providedIn: 'root' })
export class ContactService {
  async send(request: ContactRequest): Promise<void> {
    const endpoint = site.contactEndpoint;
    if (!endpoint) throw new ContactNotConfiguredError();

    const response = await fetch(endpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify(request),
    });
    if (!response.ok) throw new Error(`Falha no envio (${response.status}).`);
  }
}
