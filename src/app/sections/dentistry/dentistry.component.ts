import { NgOptimizedImage } from '@angular/common';
import { ChangeDetectionStrategy, Component } from '@angular/core';
import { ImageRevealDirective } from '../../core/animations/image-reveal.directive';
import { RevealDirective } from '../../core/animations/reveal.directive';
import { SplitTextDirective } from '../../core/animations/split-text.directive';
import { visibleCases } from '../../core/data/cases';
import { dentistryPrinciples, procedures } from '../../core/data/site-content';
import { BeforeAfterRevealComponent } from '../../shared/before-after-reveal/before-after-reveal.component';

/**
 * Odontologia — composição diferente da estética: imagem fixa (sticky) + lista que rola.
 */
@Component({
  selector: 'app-dentistry',
  imports: [NgOptimizedImage, ImageRevealDirective, RevealDirective, SplitTextDirective, BeforeAfterRevealComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  styleUrl: './dentistry.component.scss',
  template: `
    <section id="odontologia" class="dentistry section" aria-labelledby="dentistry-title">
      <div class="dentistry__grid container">
        <div class="dentistry__media">
          <div class="dentistry__frame" appImageReveal revealFrom="bottom">
            <img
              ngSrc="dentistry-portrait"
              fill
              sizes="(min-width: 1024px) 40vw, 100vw"
              alt="Drª. Victoria Da Rocha de jaleco branco com o espelho odontológico na mão"
            />
          </div>
        </div>

        <div class="dentistry__content">
          <h2 id="dentistry-title" class="h2" appSplitText>Sorriso e rosto, avaliados juntos.</h2>
          <p class="lead" appReveal>
            Um sorriso harmônico é aquele que combina com o rosto em que está. Por isso, a odontologia e a estética
            facial partem da mesma análise: proporção, saúde e naturalidade.
          </p>

          <ol class="dentistry__list" role="list" appReveal revealChildren="li">
            @for (item of principles; track item.title; let i = $index) {
              <li>
                <span class="dentistry__num" aria-hidden="true">{{ '0' + (i + 1) }}</span>
                <div>
                  <h3 class="h3">{{ item.title }}</h3>
                  <p>{{ item.text }}</p>
                </div>
              </li>
            }
          </ol>

          @if (treatments.length) {
            <h3 class="dentistry__subtitle">Tratamentos</h3>
            <ul class="dentistry__treatments" role="list" appReveal revealChildren="li">
              @for (t of treatments; track t.slug) {
                <li>
                  <strong>{{ t.name }}</strong>
                  <span>{{ t.summary }}</span>
                </li>
              }
            </ul>
          }

          @for (item of cases; track item.slug) {
            <app-before-after-reveal class="dentistry__case" [case]="item" />
          }
        </div>
      </div>
    </section>
  `,
})
export class DentistryComponent {
  protected readonly principles = dentistryPrinciples;
  /** TODO: tratamentos aparecem quando confirmados em site-content.ts. */
  protected readonly treatments = procedures.filter((p) => p.area === 'odontologia' && p.confirmed);
  protected readonly cases = visibleCases('odontologia').slice(0, 1);
}
