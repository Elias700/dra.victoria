import { Directive, ElementRef, inject, input } from '@angular/core';
import { MOTION } from './scroll-animation.service';
import { useAnimation } from './use-animation';

/**
 * Máscara que se abre devagar sobre a imagem + zoom-out sutil (1.08 → 1).
 * Metáfora da marca: realçar, não transformar.
 * O host deve ter overflow: hidden e aspect-ratio reservado (sem CLS).
 */
@Directive({
  selector: '[appImageReveal]',
  host: { 'data-anim': 'image' },
})
export class ImageRevealDirective {
  readonly revealFrom = input<'bottom' | 'top' | 'left' | 'right'>('bottom');
  readonly revealDelay = input(0);

  constructor() {
    const host = inject<ElementRef<HTMLElement>>(ElementRef);

    useAnimation(
      () => host.nativeElement,
      ({ gsap, ScrollTrigger }) => {
        const el = host.nativeElement;
        const media = el.querySelector<HTMLImageElement | HTMLVideoElement>('img, video');
        const from = {
          bottom: 'inset(100% 0% 0% 0%)',
          top: 'inset(0% 0% 100% 0%)',
          left: 'inset(0% 100% 0% 0%)',
          right: 'inset(0% 0% 0% 100%)',
        }[this.revealFrom()];

        // A máscara fechada impede o lazy loading nativo de antecipar a foto: pede antes de ela entrar na tela.
        if (media instanceof HTMLImageElement) {
          ScrollTrigger.create({
            trigger: el,
            start: 'top bottom+=75%',
            once: true,
            onEnter: () => (media.loading = 'eager'),
          });
        }

        const tl = gsap.timeline({
          delay: this.revealDelay(),
          scrollTrigger: { trigger: el, start: 'top 88%', once: true },
        });
        tl.fromTo(el, { clipPath: from }, { clipPath: 'inset(0% 0% 0% 0%)', duration: MOTION.durationLong, ease: MOTION.ease });
        if (media) {
          tl.fromTo(media, { scale: 1.08 }, { scale: 1, duration: 1.8, ease: MOTION.ease }, 0);
        }
      },
    );
  }
}
