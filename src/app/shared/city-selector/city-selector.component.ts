import { ChangeDetectionStrategy, Component, inject, input } from '@angular/core';
import { CityService } from '../../core/city.service';
import { locations } from '../../core/data/site-content';

/** Seletor discreto de cidade: grupo de botões com aria-pressed. */
@Component({
  selector: 'app-city-selector',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { role: 'group', '[attr.aria-label]': '"Escolher cidade de atendimento"', '[class.is-dark]': 'tone() === "dark"' },
  styleUrl: './city-selector.component.scss',
  template: `
    @for (loc of locations; track loc.id) {
      <button
        type="button"
        class="city"
        [attr.aria-pressed]="cities.city() === loc.id"
        (click)="cities.select(loc.id)"
      >
        {{ loc.city }}
      </button>
    }
  `,
})
export class CitySelectorComponent {
  protected readonly cities = inject(CityService);
  protected readonly locations = locations;
  readonly tone = input<'light' | 'dark'>('light');
}
