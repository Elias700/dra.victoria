import { DOCUMENT } from '@angular/common';
import {
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  NgZone,
  afterNextRender,
  computed,
  inject,
  signal,
} from '@angular/core';
import { locations, whatsappLink } from '../../core/data/site-content';
import { IconComponent } from '../icon/icon.component';

/**
 * Botão flutuante de WhatsApp: aparece depois do hero.
 * Com números diferentes por cidade, abre uma pequena escolha de cidade.
 * Sem nenhum número cadastrado (TODO), não é renderizado.
 */
@Component({
  selector: 'app-whatsapp-fab',
  imports: [IconComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  styleUrl: './whatsapp-fab.component.scss',
  host: { '(document:keydown.escape)': 'open.set(false)' },
  template: `
    @if (options().length) {
      <div class="fab" [class.is-visible]="visible()">
        @if (options().length > 1) {
          <div id="fab-cities" class="fab__menu" [class.is-open]="open()" [attr.inert]="open() ? null : ''">
            @for (opt of options(); track opt.id) {
              <a class="fab__option" [href]="opt.href" target="_blank" rel="noopener">
                {{ opt.city }} <span class="visually-hidden">(WhatsApp, abre em nova aba)</span>
              </a>
            }
          </div>
          <button
            type="button"
            class="fab__button"
            aria-controls="fab-cities"
            [attr.aria-expanded]="open()"
            (click)="open.set(!open())"
          >
            <app-icon name="whatsapp" />
            <span class="fab__label">Agendar pelo WhatsApp</span>
          </button>
        } @else {
          <a class="fab__button" [href]="options()[0].href" target="_blank" rel="noopener">
            <app-icon name="whatsapp" />
            <span class="fab__label">Agendar pelo WhatsApp</span>
            <span class="visually-hidden">(abre em nova aba)</span>
          </a>
        }
      </div>
    }
  `,
})
export class WhatsappFabComponent {
  protected readonly visible = signal(false);
  protected readonly open = signal(false);

  protected readonly options = computed(() => {
    const withNumber = locations
      .map((loc) => ({ id: loc.id, city: loc.city, number: loc.whatsapp, href: whatsappLink(loc) }))
      .filter((o): o is { id: typeof o.id; city: string; number: string; href: string } => !!o.href && !!o.number);
    // Mesmo número nas duas cidades → um botão só.
    const unique = new Set(withNumber.map((o) => o.number));
    return unique.size === 1 ? withNumber.slice(0, 1) : withNumber;
  });

  constructor() {
    const document = inject(DOCUMENT);
    const zone = inject(NgZone);
    const destroyRef = inject(DestroyRef);

    afterNextRender(() => {
      if (!this.options().length) return;
      const hero = document.getElementById('inicio');
      if (!hero || !('IntersectionObserver' in window)) {
        this.visible.set(true);
        return;
      }
      zone.runOutsideAngular(() => {
        const observer = new IntersectionObserver(([entry]) => {
          zone.run(() => this.visible.set(!entry.isIntersecting));
        });
        observer.observe(hero);
        destroyRef.onDestroy(() => observer.disconnect());
      });
    });
  }
}
