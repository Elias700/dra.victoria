import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RevealDirective } from '../../core/animations/reveal.directive';
import { testimonials } from '../../core/data/site-content';

/** Depoimentos reais apenas (AGENTS.md, seção 6). Sem itens habilitados, nada é renderizado. */
@Component({
  selector: 'app-testimonials',
  imports: [RevealDirective],
  changeDetection: ChangeDetectionStrategy.OnPush,
  styles: `
    .list {
      display: grid;
      gap: var(--space-l);
      margin-top: var(--space-l);
    }
    @media (min-width: 768px) {
      .list {
        grid-template-columns: repeat(2, 1fr);
      }
    }
    blockquote {
      font-family: var(--font-serif);
      font-size: clamp(1.4rem, 1.1rem + 1vw, 2rem);
      font-style: italic;
      line-height: 1.35;
    }
    figcaption {
      margin-top: 1rem;
      font-size: 0.875rem;
      letter-spacing: 0.12em;
      text-transform: uppercase;
      color: var(--color-ink-soft);
    }
  `,
  template: `
    @if (items.length) {
      <section id="depoimentos" class="section" aria-labelledby="testimonials-title">
        <div class="container">
          <h2 id="testimonials-title" class="h2">Em palavras de quem passou por aqui</h2>
          <div class="list" appReveal revealChildren="figure">
            @for (t of items; track t.text) {
              <figure>
                <blockquote>
                  <p>“{{ t.text }}”</p>
                </blockquote>
                <figcaption>{{ t.author }} · {{ t.source }}</figcaption>
              </figure>
            }
          </div>
        </div>
      </section>
    }
  `,
})
export class TestimonialsComponent {
  protected readonly items = testimonials.filter((t) => t.enabled);
}
