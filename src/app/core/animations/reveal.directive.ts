import { Directive, ElementRef, inject, input } from '@angular/core';
import { MOTION } from './scroll-animation.service';
import { useAnimation } from './use-animation';

/**
 * Fade + subida curta ao entrar na viewport.
 * Com `revealChildren`, anima os filhos (seletor) com stagger delicado.
 */
@Directive({
  selector: '[appReveal]',
  host: { 'data-anim': 'reveal' },
})
export class RevealDirective {
  readonly revealDelay = input(0);
  readonly revealY = input(40);
  readonly revealChildren = input<string | null>(null);
  readonly revealStagger = input(0.12);
  readonly revealStart = input<string>(MOTION.start);

  constructor() {
    const host = inject<ElementRef<HTMLElement>>(ElementRef);

    useAnimation(
      () => host.nativeElement,
      ({ gsap }) => {
        const el = host.nativeElement;
        const childSelector = this.revealChildren();
        const targets = childSelector ? Array.from(el.querySelectorAll<HTMLElement>(childSelector)) : [el];
        if (childSelector) gsap.set(el, { opacity: 1 });

        gsap.fromTo(
          targets,
          { opacity: 0, y: this.revealY() },
          {
            opacity: 1,
            y: 0,
            duration: MOTION.duration,
            ease: MOTION.easeSoft,
            delay: this.revealDelay(),
            stagger: this.revealStagger(),
            clearProps: 'transform',
            scrollTrigger: { trigger: el, start: this.revealStart(), once: true },
          },
        );
      },
    );
  }
}
