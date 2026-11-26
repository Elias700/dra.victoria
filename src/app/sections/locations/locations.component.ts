import { ChangeDetectionStrategy, Component, ElementRef, computed, inject, viewChildren } from '@angular/core';
import { DomSanitizer, SafeResourceUrl } from '@angular/platform-browser';
import { RevealDirective } from '../../core/animations/reveal.directive';
import { SplitTextDirective } from '../../core/animations/split-text.directive';
import { CityService } from '../../core/city.service';
import { CityId, formatAddress, locations, professional, whatsappLink } from '../../core/data/site-content';
import { IconComponent } from '../../shared/icon/icon.component';

/**
 * Onde atendo — abas acessíveis (role="tablist") Salvador | Brasília.
 * Troca de cidade com crossfade + máscara suave (CSS). Mapas com loading="lazy".
 */
@Component({
  selector: 'app-locations',
  imports: [RevealDirective, SplitTextDirective, IconComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  styleUrl: './locations.component.scss',
  templateUrl: './locations.component.html',
})
export class LocationsComponent {
  protected readonly cities = inject(CityService);
  private readonly sanitizer = inject(DomSanitizer);
  private readonly tabs = viewChildren<ElementRef<HTMLButtonElement>>('tab');

  protected readonly locations = locations;
  protected readonly professional = professional;

  protected readonly view = computed(() =>
    locations.map((loc) => ({
      ...loc,
      address: formatAddress(loc),
      whatsappHref: whatsappLink(loc),
      map: loc.mapEmbedUrl ? (this.sanitizer.bypassSecurityTrustResourceUrl(loc.mapEmbedUrl) as SafeResourceUrl) : null,
    })),
  );

  protected select(id: CityId): void {
    this.cities.select(id);
  }

  /** Setas ←/→, Home e End movem entre as abas (padrão WAI-ARIA). */
  protected onTabKeydown(event: KeyboardEvent, index: number): void {
    const count = locations.length;
    let next: number | null = null;
    if (event.key === 'ArrowRight') next = (index + 1) % count;
    if (event.key === 'ArrowLeft') next = (index - 1 + count) % count;
    if (event.key === 'Home') next = 0;
    if (event.key === 'End') next = count - 1;
    if (next === null) return;
    event.preventDefault();
    this.select(locations[next].id);
    this.tabs()[next]?.nativeElement.focus();
  }
}
