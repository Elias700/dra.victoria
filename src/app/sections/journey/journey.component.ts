import { ChangeDetectionStrategy, Component, ElementRef, viewChild } from '@angular/core';
import { MOTION } from '../../core/animations/scroll-animation.service';
import { useAnimation } from '../../core/animations/use-animation';
import { journeySteps } from '../../core/data/site-content';

/**
 * Como é o atendimento — passo a passo 01–04.
 * Desktop (≥1024px): seção em pin; o número grande troca com máscara e a linha de progresso
 * avança com o scroll. Mobile: lista com reveals simples.
 */
@Component({
  selector: 'app-journey',
  changeDetection: ChangeDetectionStrategy.OnPush,
  styleUrl: './journey.component.scss',
  template: `
    <section id="atendimento" class="journey" aria-labelledby="journey-title" #section>
      <div class="journey__inner container">
        <header class="journey__head">
          <h2 id="journey-title" class="h2">Como é o seu atendimento</h2>
          <p class="journey__intro">
            Sem pressa e sem promessas. Cada etapa existe para que você decida com segurança e informação.
          </p>
          <div class="journey__counter" aria-hidden="true">
            <span class="journey__counter-track">
              @for (step of steps; track step.title; let i = $index) {
                <span class="journey__counter-num">{{ '0' + (i + 1) }}</span>
              }
            </span>
          </div>
          <div class="journey__progress" aria-hidden="true"><span></span></div>
        </header>

        <ol class="journey__steps" role="list">
          @for (step of steps; track step.title; let i = $index) {
            <li class="journey__step">
              <span class="journey__num" aria-hidden="true">{{ '0' + (i + 1) }}</span>
              <h3 class="h3"><span class="visually-hidden">Etapa {{ i + 1 }}: </span>{{ step.title }}</h3>
              <p>{{ step.text }}</p>
            </li>
          }
        </ol>
      </div>
    </section>
  `,
})
export class JourneyComponent {
  protected readonly steps = journeySteps;
  private readonly section = viewChild.required<ElementRef<HTMLElement>>('section');

  constructor() {
    useAnimation(
      () => this.section().nativeElement,
      ({ gsap }) => {
        const el = this.section().nativeElement;
        const q = gsap.utils.selector(el);
        const steps = q('.journey__step');
        const mm = gsap.matchMedia();

        mm.add('(min-width: 1024px)', () => {
          const count = steps.length;
          gsap.set(steps, { opacity: 0.3 });
          gsap.set(steps[0], { opacity: 1 });

          const tl = gsap.timeline({
            defaults: { ease: 'none' },
            scrollTrigger: {
              trigger: el,
              start: 'top top',
              end: () => `+=${window.innerHeight * (count - 0.5)}`,
              pin: true,
              scrub: 1,
              snap: { snapTo: 1 / (count - 1), duration: { min: 0.3, max: 0.9 }, ease: 'power3.inOut', delay: 0.1 },
            },
          });
          tl.fromTo(q('.journey__progress span'), { scaleY: 1 / count }, { scaleY: 1, duration: count - 1 }, 0);
          tl.to(q('.journey__counter-track'), { yPercent: (-100 * (count - 1)) / count, duration: count - 1 }, 0);
          for (let i = 1; i < count; i++) {
            tl.to(steps[i - 1], { opacity: 0.3, duration: 0.4 }, i - 0.7);
            tl.to(steps[i], { opacity: 1, duration: 0.4 }, i - 0.7);
          }
        });

        mm.add('(max-width: 1023.98px)', () => {
          steps.forEach((step) => {
            gsap.from(step, {
              opacity: 0,
              y: 32,
              duration: MOTION.duration,
              ease: MOTION.easeSoft,
              scrollTrigger: { trigger: step, start: MOTION.start, once: true },
            });
          });
        });

        return () => mm.revert();
      },
    );
  }
}
