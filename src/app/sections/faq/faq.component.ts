import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RevealDirective } from '../../core/animations/reveal.directive';
import { SplitTextDirective } from '../../core/animations/split-text.directive';
import { faq } from '../../core/data/site-content';
import { IconComponent } from '../../shared/icon/icon.component';

/**
 * FAQ em acordeão com <details>/<summary>: acessível por teclado e leitor de tela
 * sem JS. O schema FAQPage é gerado em core/seo/json-ld.ts a partir dos mesmos dados.
 */
@Component({
  selector: 'app-faq',
  imports: [RevealDirective, SplitTextDirective, IconComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  styleUrl: './faq.component.scss',
  template: `
    <section id="duvidas" class="faq section" aria-labelledby="faq-title">
      <div class="faq__grid container">
        <header class="faq__head">
          <h2 id="faq-title" class="h2" appSplitText>Dúvidas frequentes</h2>
          <p class="faq__intro">
            Informações gerais. Cada caso é avaliado individualmente, e as respostas para você vêm na consulta.
          </p>
        </header>

        <div class="faq__list" appReveal revealChildren="details" [revealStagger]="0.08">
          @for (item of items; track item.question) {
            <details class="faq__item">
              <summary>
                <h3>{{ item.question }}</h3>
                <app-icon name="plus" class="faq__icon" />
              </summary>
              <div class="faq__answer">
                <p>{{ item.answer }}</p>
              </div>
            </details>
          }
        </div>
      </div>
    </section>
  `,
})
export class FaqComponent {
  protected readonly items = faq.filter((i) => i.enabled);
}
