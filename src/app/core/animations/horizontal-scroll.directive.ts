import { Directive, ElementRef, inject, input } from '@angular/core';
import { useAnimation } from './use-animation';

/**
 * Scroll horizontal em pin (desktop ≥ 1024px). Abaixo disso o trilho vira
 * um carrossel nativo com scroll-snap e swipe (definido no CSS do componente).
 *
 * O host recebe a classe `is-pinned` enquanto o modo desktop está ativo.
 */
@Directive({ selector: '[appHorizontalScroll]' })
export class HorizontalScrollDirective {
  /** Seletor do trilho que se move. */
  readonly track = input.required<string>();
  /** Liga o pin horizontal (ex.: só quando há cartões suficientes para rolar). */
  readonly hscrollEnabled = input(true);

  constructor() {
    const host = inject<ElementRef<HTMLElement>>(ElementRef);

    useAnimation(
      () => host.nativeElement,
      ({ gsap }) => {
        const el = host.nativeElement;
        const track = el.querySelector<HTMLElement>(this.track());
        if (!track || !this.hscrollEnabled()) return;

        const mm = gsap.matchMedia();
        mm.add('(min-width: 1024px)', () => {
          el.classList.add('is-pinned');
          const distance = () => Math.max(0, track.scrollWidth - track.clientWidth);

          gsap.to(track, {
            x: () => -distance(),
            ease: 'none',
            scrollTrigger: {
              trigger: el,
              start: 'top top',
              end: () => `+=${distance()}`,
              pin: true,
              scrub: 1,
              invalidateOnRefresh: true,
            },
          });

          return () => el.classList.remove('is-pinned');
        });
        return () => mm.revert();
      },
    );
  }
}
