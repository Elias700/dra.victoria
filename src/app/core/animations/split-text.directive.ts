import { Directive, ElementRef, inject, input } from '@angular/core';
import { MOTION } from './scroll-animation.service';
import { useAnimation } from './use-animation';

/**
 * Texto dividido com SplitText.
 * - `reveal`: linhas sobem por trás de uma máscara (uma vez, ao entrar na viewport).
 * - `scrub`: palavras ganham opacidade conforme o scroll (leitura "palavra a palavra").
 *
 * Use só em textos estáticos (o DOM interno é reescrito pelo SplitText).
 */
@Directive({
  selector: '[appSplitText]',
  host: { 'data-anim': 'split' },
})
export class SplitTextDirective {
  readonly splitMode = input<'reveal' | 'scrub'>('reveal');
  readonly splitDelay = input(0);
  readonly splitStart = input<string>(MOTION.start);

  constructor() {
    const host = inject<ElementRef<HTMLElement>>(ElementRef);

    useAnimation(
      () => host.nativeElement,
      ({ gsap, SplitText }) => {
        const el = host.nativeElement;

        if (this.splitMode() === 'scrub') {
          SplitText.create(el, {
            type: 'words',
            autoSplit: true,
            aria: 'none', // o texto continua no DOM; evita aria-label em <p>
            onSplit: (self) => {
              gsap.set(el, { opacity: 1 });
              return gsap.fromTo(
                self.words,
                { opacity: 0.55 }, // mantém contraste ≥ 3:1 mesmo antes de revelar
                {
                  opacity: 1,
                  ease: 'none',
                  stagger: 0.1,
                  scrollTrigger: { trigger: el, start: 'top 80%', end: 'bottom 50%', scrub: 0.6 },
                },
              );
            },
          });
          return;
        }

        SplitText.create(el, {
          type: 'lines',
          mask: 'lines',
          linesClass: 'split-line', // a máscara recebe .split-line-mask (styles.scss)
          autoSplit: true,
          aria: 'none',
          onSplit: (self) => {
            gsap.set(el, { opacity: 1 });
            return gsap.from(self.lines, {
              yPercent: 125,
              duration: 1.3,
              ease: MOTION.ease,
              stagger: MOTION.stagger,
              delay: this.splitDelay(),
              scrollTrigger: { trigger: el, start: this.splitStart(), once: true },
            });
          },
        });
      },
    );
  }
}
