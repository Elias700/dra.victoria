import { DestroyRef, NgZone, afterNextRender, inject } from '@angular/core';
import { ScrollAnimationService } from './scroll-animation.service';

type Cleanup = void | (() => void);

/**
 * Registra uma animação de forma segura para SSR. Deve ser chamado no construtor
 * (contexto de injeção) de um componente ou diretiva.
 *
 * - roda só no navegador, depois do primeiro render (afterNextRender) e do carregamento do GSAP;
 * - não roda com prefers-reduced-motion (o conteúdo já fica visível pelo CSS);
 * - roda fora da zona do Angular;
 * - tudo criado dentro de `setup` vive num gsap.context() e é revertido no destroy.
 */
export function useAnimation(scope: () => HTMLElement | undefined, setup: (anim: ScrollAnimationService) => Cleanup): void {
  const anim = inject(ScrollAnimationService);
  const destroyRef = inject(DestroyRef);
  const zone = inject(NgZone);

  let destroyed = false;
  destroyRef.onDestroy(() => (destroyed = true));

  afterNextRender(async () => {
    if (!anim.enabled) return;
    await anim.init();
    const el = scope();
    if (!el || destroyed) return;

    zone.runOutsideAngular(() => {
      let cleanup: Cleanup;
      const ctx = anim.gsap.context(() => {
        cleanup = setup(anim);
      }, el);
      anim.refresh();
      destroyRef.onDestroy(() => {
        if (typeof cleanup === 'function') cleanup();
        ctx.revert();
      });
    });
  });
}
