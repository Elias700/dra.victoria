import { NgOptimizedImage } from '@angular/common';
import { ChangeDetectionStrategy, Component } from '@angular/core';
import { HorizontalScrollDirective } from '../../core/animations/horizontal-scroll.directive';
import { ImageRevealDirective } from '../../core/animations/image-reveal.directive';
import { RevealDirective } from '../../core/animations/reveal.directive';
import { SplitTextDirective } from '../../core/animations/split-text.directive';
import { visibleCases } from '../../core/data/cases';
import { facialPillars, procedures } from '../../core/data/site-content';
import { BeforeAfterRevealComponent } from '../../shared/before-after-reveal/before-after-reveal.component';

@Component({
  selector: 'app-facial-aesthetics',
  imports: [
    NgOptimizedImage,
    HorizontalScrollDirective,
    ImageRevealDirective,
    RevealDirective,
    SplitTextDirective,
    BeforeAfterRevealComponent,
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
  styleUrl: './facial-aesthetics.component.scss',
  template: `
    <section id="estetica-facial" class="facial" aria-labelledby="facial-title">
      <div class="facial__intro container">
        <h2 id="facial-title" class="h2" appSplitText>Harmonização facial que começa pela escuta.</h2>
        <div class="facial__lead" appReveal [revealDelay]="0.15">
          <p class="lead">
            Na visão da Drª. Victoria, harmonizar é analisar o rosto como um todo, entender o que pede equilíbrio e
            planejar com moderação. Menos volume, mais intenção.
          </p>
        </div>
      </div>

      <div
        class="hscroll"
        [class.hscroll--grid]="cardCount <= 3"
        appHorizontalScroll
        track=".hscroll__track"
        [hscrollEnabled]="cardCount > 3"
      >
        <ol class="hscroll__track" role="list" aria-label="Princípios da harmonização facial">
          @for (pillar of pillars; track pillar.title; let i = $index) {
            <li class="card" [class.card--wide]="pillar.wide">
              <div class="card__media" appImageReveal [revealDelay]="i * 0.14">
                <div class="card__zoom">
                  <img
                    [ngSrc]="pillar.image"
                    fill
                    [sizes]="pillar.landscape ? landscapeSizes : portraitSizes"
                    [style.object-position]="pillar.focus"
                    [alt]="pillar.alt"
                  />
                </div>
              </div>
              <div class="card__body">
                <span class="card__index" aria-hidden="true">{{ '0' + (i + 1) }}</span>
                <h3 class="h3">{{ pillar.title }}</h3>
                <p>{{ pillar.text }}</p>
              </div>
            </li>
          }
          @for (proc of confirmedProcedures; track proc.slug) {
            <li class="card card--procedure">
              <div class="card__body">
                <span class="card__index" aria-hidden="true">Procedimento</span>
                <h3 class="h3">{{ proc.name }}</h3>
                <p>{{ proc.summary }}</p>
                <p class="card__note">Indicação definida somente após avaliação.</p>
              </div>
            </li>
          }
        </ol>
      </div>

      @if (cases.length) {
        <div class="facial__cases container">
          @for (item of cases; track item.slug) {
            <app-before-after-reveal [case]="item" />
          }
        </div>
      }
    </section>
  `,
})
export class FacialAestheticsComponent {
  protected readonly pillars = facialPillars;
  protected readonly portraitSizes = '(min-width: 1024px) 30vw, 82vw';
  /** Foto horizontal em moldura 4:5: a largura útil é a altura da moldura × 1,5. */
  protected readonly landscapeSizes = '(min-width: 1024px) 55vw, (min-width: 640px) 100vw, 154vw';
  /** TODO: procedimentos aparecem aqui quando confirmados em site-content.ts. */
  protected readonly confirmedProcedures = procedures.filter((p) => p.area === 'estetica-facial' && p.confirmed);
  protected readonly cases = visibleCases('estetica-facial').slice(0, 2);
  protected readonly cardCount = this.pillars.length + this.confirmedProcedures.length;
}
