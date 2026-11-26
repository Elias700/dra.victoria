import { Directive, ElementRef, inject, input } from '@angular/core';
import { DESKTOP_QUERY } from './scroll-animation.service';
import { useAnimation } from './use-animation';

/**
 * Parallax suave com scrub. Desligado abaixo de 768px e com reduced-motion.
 * `speed` é a fração de deslocamento (0.1 = ±10% da altura do elemento).
 */
@Directive({ selector: '[appParallax]' })
export class ParallaxDirective {
  readonly speed = input(0.1);

  constructor() {
    const host = inject<ElementRef<HTMLElement>>(ElementRef);

    useAnimation(
      () => host.nativeElement,
      ({ gsap }) => {
        const el = host.nativeElement;
        const mm = gsap.matchMedia();
        mm.add(DESKTOP_QUERY, () => {
          const amount = this.speed() * 100;
          gsap.fromTo(
            el,
            { yPercent: -amount },
            {
              yPercent: amount,
              ease: 'none',
              scrollTrigger: { trigger: el.parentElement ?? el, start: 'top bottom', end: 'bottom top', scrub: true },
            },
          );
        });
        return () => mm.revert();
      },
    );
  }
}
