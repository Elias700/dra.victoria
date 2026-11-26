import { DOCUMENT, isPlatformBrowser } from '@angular/common';
import { Injectable, NgZone, PLATFORM_ID, inject } from '@angular/core';
import type { gsap as Gsap } from 'gsap';
import type { ScrollTrigger as ScrollTriggerType } from 'gsap/ScrollTrigger';
import type { SplitText as SplitTextType } from 'gsap/SplitText';
import type Lenis from 'lenis';

/** Linguagem de movimento da marca (AGENTS.md, seção 4): lenta, precisa, sem bounce. */
export const MOTION = {
  ease: 'expo.out',
  easeSoft: 'power3.out',
  duration: 1.2,
  durationLong: 1.4,
  durationShort: 0.9,
  stagger: 0.08,
  start: 'top 85%',
} as const;

export const MOBILE_QUERY = '(max-width: 767.98px)';
export const DESKTOP_QUERY = '(min-width: 768px)';

/** Ordena gatilhos pela posição do elemento no documento. */
function byDocumentOrder(a: ScrollTriggerType, b: ScrollTriggerType): number {
  if (!a.trigger || !b.trigger || a.trigger === b.trigger) return 0;
  return a.trigger.compareDocumentPosition(b.trigger) & Node.DOCUMENT_POSITION_FOLLOWING ? -1 : 1;
}

/**
 * Carrega GSAP + ScrollTrigger + SplitText + Lenis sob demanda (import dinâmico, fora do
 * bundle inicial: a entrada do hero é CSS e não depende deles) e expõe utilitários.
 * No servidor, `enabled` é sempre false e nada é carregado.
 */
@Injectable({ providedIn: 'root' })
export class ScrollAnimationService {
  private readonly document = inject(DOCUMENT);
  private readonly zone = inject(NgZone);
  private readonly isBrowser = isPlatformBrowser(inject(PLATFORM_ID));

  private loading: Promise<void> | null = null;
  private lenis: Lenis | null = null;
  private refreshTimer: ReturnType<typeof setTimeout> | null = null;

  // Disponíveis depois que init() resolve.
  gsap!: typeof Gsap;
  ScrollTrigger!: typeof ScrollTriggerType;
  SplitText!: typeof SplitTextType;

  /** Animações ligadas (browser e sem prefers-reduced-motion). */
  get enabled(): boolean {
    return this.isBrowser && !this.reducedMotion;
  }

  get reducedMotion(): boolean {
    if (!this.isBrowser) return true;
    return this.document.defaultView?.matchMedia('(prefers-reduced-motion: reduce)').matches ?? false;
  }

  get headerOffset(): number {
    const raw = this.document.defaultView?.getComputedStyle(this.document.documentElement).getPropertyValue('--header-h');
    const rem = parseFloat(raw ?? '4.5') || 4.5;
    return rem * 16;
  }

  /** Idempotente. Chamado pelo App e por qualquer diretiva antes de criar animações. */
  init(): Promise<void> {
    if (!this.isBrowser) return Promise.resolve();
    return (this.loading ??= this.load());
  }

  private async load(): Promise<void> {
    const [{ gsap }, { ScrollTrigger }, { SplitText }, { default: LenisCtor }] = await Promise.all([
      import('gsap'),
      import('gsap/ScrollTrigger'),
      import('gsap/SplitText'),
      import('lenis'),
    ]);
    this.gsap = gsap;
    this.ScrollTrigger = ScrollTrigger;
    this.SplitText = SplitText;

    gsap.registerPlugin(ScrollTrigger, SplitText);
    // Os gatilhos nascem em ordens diferentes (hidratação, matchMedia). Recalcular na ordem do documento
    // garante que o espaço de cada pin já conte para as seções que vêm depois dele.
    ScrollTrigger.addEventListener('refreshInit', () => ScrollTrigger.sort(byDocumentOrder));
    gsap.defaults({ ease: MOTION.ease, duration: MOTION.duration });

    if (!this.reducedMotion) {
      this.zone.runOutsideAngular(() => this.startSmoothScroll(LenisCtor));
    }

    const win = this.document.defaultView!;
    // Recalcula os gatilhos depois que imagens e fontes carregarem.
    if (this.document.readyState === 'complete') this.refresh();
    else win.addEventListener('load', () => this.refresh(), { once: true });
    this.document.fonts?.ready.then(() => this.refresh());

    // Links internos "#secao" sem handler próprio: rolagem suave + foco na seção.
    this.document.addEventListener('click', (event) => this.onAnchorClick(event));

    this.document.documentElement.classList.add('anim-ready');
  }

  private startSmoothScroll(LenisCtor: typeof Lenis): void {
    const win = this.document.defaultView!;
    // Smooth scroll só com mouse/trackpad; no toque o scroll nativo é mais fluido.
    if (!win.matchMedia('(pointer: fine)').matches) return;

    this.lenis = new LenisCtor({
      duration: 1.15,
      easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      autoRaf: false,
    });
    this.lenis.on('scroll', this.ScrollTrigger.update);
    this.gsap.ticker.add((time) => this.lenis?.raf(time * 1000));
    this.gsap.ticker.lagSmoothing(0);
  }

  /** Agrupa vários pedidos de refresh num só. */
  refresh(): void {
    if (!this.isBrowser) return;
    if (this.refreshTimer) clearTimeout(this.refreshTimer);
    this.refreshTimer = setTimeout(() => {
      this.zone.runOutsideAngular(() => this.ScrollTrigger?.refresh());
    }, 120);
  }

  /** Rola até uma âncora compensando o header fixo e move o foco para a seção. */
  scrollToHash(hash: string): void {
    if (!this.isBrowser) return;
    const target = this.document.getElementById(hash.replace(/^#/, ''));
    if (!target) return;

    const focusTarget = () => {
      if (!target.hasAttribute('tabindex')) target.setAttribute('tabindex', '-1');
      target.focus({ preventScroll: true });
    };

    const offset = -this.headerOffset + 1;
    if (this.lenis) {
      // o Lenis já respeita o scroll-padding-top do <html> (= altura do header)
      this.lenis.scrollTo(target, { duration: 1.4, onComplete: focusTarget });
    } else {
      const top = target.getBoundingClientRect().top + (this.document.defaultView?.scrollY ?? 0) + offset;
      this.document.defaultView?.scrollTo({ top, behavior: this.reducedMotion ? 'auto' : 'smooth' });
      focusTarget();
    }
    this.document.defaultView?.history.replaceState(null, '', `#${target.id}`);
  }

  private onAnchorClick(event: MouseEvent): void {
    if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey) return;
    const link = (event.target as Element | null)?.closest?.('a[href^="#"]');
    const hash = link?.getAttribute('href');
    if (!hash || hash.length < 2 || !this.document.getElementById(hash.slice(1))) return;
    event.preventDefault();
    this.scrollToHash(hash);
  }

  /** Pausa o scroll (menu mobile aberto). */
  lockScroll(locked: boolean): void {
    if (!this.isBrowser) return;
    if (this.lenis) {
      if (locked) this.lenis.stop();
      else this.lenis.start();
    }
    this.document.documentElement.style.overflow = locked ? 'hidden' : '';
  }
}
