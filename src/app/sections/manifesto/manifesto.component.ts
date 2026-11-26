import { ChangeDetectionStrategy, Component, ElementRef, viewChild } from '@angular/core';
import { DESKTOP_QUERY, MOBILE_QUERY } from '../../core/animations/scroll-animation.service';
import { useAnimation } from '../../core/animations/use-animation';
import { MarqueeComponent } from '../../shared/marquee/marquee.component';

/**
 * Manifesto — animação de assinatura.
 * Scrub: "Menos exagero." se desfaz; "Mais autenticidade." ganha nitidez e peso
 * (crossfade entre uma camada desfocada/leve e uma nítida/encorpada — só opacity/transform);
 * o fundo passa do claro para o tom profundo (camada com opacity).
 * Desktop: em pin. Mobile: mesmo scrub, sem pin.
 *
 * Sem JS ou com reduced-motion, o CSS mostra direto o estado final legível.
 */
@Component({
  selector: 'app-manifesto',
  imports: [MarqueeComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  styleUrl: './manifesto.component.scss',
  template: `
    <section id="filosofia" class="manifesto" aria-labelledby="manifesto-title" #section>
      <div class="manifesto__bg" aria-hidden="true"></div>
      <div class="manifesto__stage container">
        <h2 id="manifesto-title" class="manifesto__title">
          <span class="manifesto__less">Menos exagero.</span>
          <span class="manifesto__more">
            <span class="manifesto__more-soft" aria-hidden="true">Mais autenticidade.</span>
            <span class="manifesto__more-sharp">Mais <em>autenticidade.</em></span>
          </span>
        </h2>

        <div class="manifesto__body">
          <p class="lead">
            Harmonizar é equilibrar e realçar traços que já são seus. É respeitar a anatomia, a expressão e a
            individualidade de cada rosto, sem padronizar ninguém.
          </p>
          <p>
            O objetivo não é parecer outra pessoa. É reconhecer você no espelho, com mais leveza.
          </p>
        </div>
      </div>
    </section>
    <app-marquee
      [words]="['Equilíbrio', 'Naturalidade', 'Individualidade', 'Segurança', 'Autenticidade']"
      tone="dark"
    />
  `,
})
export class ManifestoComponent {
  private readonly section = viewChild.required<ElementRef<HTMLElement>>('section');

  constructor() {
    useAnimation(
      () => this.section().nativeElement,
      ({ gsap }) => {
        const el = this.section().nativeElement;
        const q = gsap.utils.selector(el);

        const build = (trigger: ScrollTrigger.Vars) => {
          const tl = gsap.timeline({ defaults: { ease: 'none' }, scrollTrigger: trigger });
          tl.fromTo(q('.manifesto__less'), { opacity: 1, y: 0 }, { opacity: 0.14, y: -12, duration: 0.5 }, 0)
            .fromTo(q('.manifesto__bg'), { opacity: 0 }, { opacity: 1, duration: 0.45 }, 0.15)
            .fromTo(q('.manifesto__more-soft'), { opacity: 0.55 }, { opacity: 0, duration: 0.4 }, 0.25)
            .fromTo(q('.manifesto__more-sharp'), { opacity: 0, y: 14 }, { opacity: 1, y: 0, duration: 0.4 }, 0.25)
            .fromTo(q('.manifesto__body > *'), { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: 0.3, stagger: 0.08 }, 0.6);
          return tl;
        };

        const mm = gsap.matchMedia();
        mm.add(DESKTOP_QUERY, () => {
          build({ trigger: el, start: 'top top', end: '+=150%', pin: true, scrub: 1, anticipatePin: 1 });
        });
        mm.add(MOBILE_QUERY, () => {
          build({ trigger: el, start: 'top 75%', end: 'bottom 70%', scrub: 0.8 });
        });
        return () => mm.revert();
      },
    );
  }
}
