import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { brand, formatAddress, instagramUrl, locations, navLinks, professional } from '../../core/data/site-content';
import { IconComponent } from '../icon/icon.component';

@Component({
  selector: 'app-footer',
  imports: [RouterLink, IconComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  styleUrl: './footer.component.scss',
  template: `
    <footer class="footer">
      <div class="container">
        <p class="footer__slogan" aria-hidden="true">
          {{ brand.sloganLine1 }} <em>{{ brand.sloganLine2 }}</em>
        </p>

        <div class="footer__grid">
          <div class="footer__id">
            <p class="footer__name">{{ professional.name }}</p>
            <p class="footer__areas">{{ brand.areas }}</p>
            <p class="footer__cro">
              {{ professional.title }} — {{ professional.croBA }}
              @if (professional.croDF) {
                · {{ professional.croDF }}
              }
            </p>
          </div>

          <div>
            <h2 class="footer__title">Onde atendo</h2>
            <ul role="list" class="footer__list">
              @for (loc of locations; track loc.id) {
                <li>
                  <strong>{{ loc.label }}</strong>
                  @if (address(loc); as addr) {
                    <span>{{ addr }}</span>
                  }
                  @if (loc.clinic; as clinic) {
                    <span>{{ clinic.name }} · EPAO {{ clinic.epao }} · RT {{ clinic.technicalLead }}</span>
                  }
                </li>
              }
            </ul>
          </div>

          <nav aria-label="Links rápidos">
            <h2 class="footer__title">Navegação</h2>
            <ul role="list" class="footer__list footer__list--links">
              @for (link of links; track link.href) {
                <li><a [href]="'/' + link.href">{{ link.label }}</a></li>
              }
              <li><a routerLink="/politica-de-privacidade">Política de Privacidade</a></li>
            </ul>
          </nav>

          @if (instagram) {
            <div>
              <h2 class="footer__title">Redes</h2>
              <a class="footer__social" [href]="instagram" target="_blank" rel="noopener">
                <app-icon name="instagram" /> Instagram <span class="visually-hidden">(abre em nova aba)</span>
              </a>
            </div>
          }
        </div>

        <div class="footer__bottom">
          <p>© {{ year }} {{ professional.name }}. Todos os direitos reservados.</p>
          <p>Resultados de procedimentos variam de pessoa para pessoa.</p>
        </div>
      </div>
    </footer>
  `,
})
export class FooterComponent {
  protected readonly brand = brand;
  protected readonly professional = professional;
  protected readonly locations = locations;
  protected readonly links = navLinks;
  protected readonly instagram = instagramUrl();
  protected readonly year = new Date().getFullYear();
  protected readonly address = formatAddress;
}
