import { DOCUMENT } from '@angular/common';
import {
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  ElementRef,
  NgZone,
  afterNextRender,
  computed,
  inject,
  input,
  signal,
  viewChild,
} from '@angular/core';
import { ScrollAnimationService } from '../../core/animations/scroll-animation.service';
import { ProcedureCase } from '../../core/data/cases';
import { professional } from '../../core/data/site-content';

type Mode = 'idle' | 'intro' | 'compare';

/**
 * Antes e depois com revelação elegante (AGENTS.md, seção 6).
 *
 * - Mouse: ao entrar, cortina vertical revela o DEPOIS (0,9s, expo.out) com linha fina;
 *   depois a cortina segue o cursor (modo comparação); ao sair, recolhe (0,6s).
 * - Toque: tocar alterna; arrastar compara. Demonstração única ao entrar na viewport.
 * - Teclado: foco revela; Enter/Espaço alternam; ←/→ movem a cortina (role="slider").
 * - Leitor de tela: alt próprio em cada imagem + aria-live "Mostrando antes/depois".
 * - prefers-reduced-motion: troca instantânea, sem zoom.
 *
 * Imagens em <img> nativo (não NgOptimizedImage) para controlar loading="lazy" +
 * fetchpriority="low" nas duas, carregadas juntas para não haver atraso no hover.
 */
@Component({
  selector: 'app-before-after-reveal',
  changeDetection: ChangeDetectionStrategy.OnPush,
  styleUrl: './before-after-reveal.component.scss',
  templateUrl: './before-after-reveal.component.html',
})
export class BeforeAfterRevealComponent {
  readonly item = input.required<ProcedureCase>({ alias: 'case' });
  /** Modo comparação (cortina segue o cursor) depois da revelação. */
  readonly compare = input(true);

  protected readonly cro = `${professional.name} — ${professional.croBA}`;
  protected readonly showingAfter = signal(false);
  protected readonly interacted = signal(false);
  protected readonly announcement = signal('');
  protected readonly finePointer = signal(true);
  protected readonly ratio = computed(() => `${this.item().width} / ${this.item().height}`);
  protected readonly areaLabel = computed(() => (this.item().area === 'odontologia' ? 'Odontologia' : 'Estética Facial'));

  private readonly stage = viewChild.required<ElementRef<HTMLElement>>('stage');
  private readonly handle = viewChild.required<ElementRef<HTMLElement>>('handle');
  private readonly afterImg = viewChild.required<ElementRef<HTMLImageElement>>('afterImg');

  private readonly anim = inject(ScrollAnimationService);
  private readonly zone = inject(NgZone);
  private readonly document = inject(DOCUMENT);
  private readonly destroyRef = inject(DestroyRef);

  private readonly state = { p: 0 };
  /** Destino da última animação (as setas somam a partir daqui, não do valor em trânsito). */
  private target = 0;
  private mode: Mode = 'idle';
  private reduced = false;
  private follow: ((value: number) => void) | null = null;

  constructor() {
    let destroyed = false;
    this.destroyRef.onDestroy(() => (destroyed = true));
    afterNextRender(async () => {
      const win = this.document.defaultView!;
      this.reduced = this.anim.reducedMotion;
      this.finePointer.set(win.matchMedia('(hover: hover) and (pointer: fine)').matches);
      await this.anim.init();
      if (!destroyed) this.zone.runOutsideAngular(() => this.bind());
    });
  }

  // ---------- API usada pelo template ----------

  protected toggle(): void {
    this.markInteracted();
    const showAfter = this.target < 50;
    this.animateTo(showAfter ? 100 : 0, showAfter ? 0.9 : 0.6);
  }

  protected onKeydown(event: KeyboardEvent): void {
    const step = event.shiftKey ? 25 : 10;
    let target: number | null = null;
    switch (event.key) {
      case 'Enter':
      case ' ':
        event.preventDefault();
        this.toggle();
        return;
      case 'ArrowRight':
      case 'ArrowUp':
        target = Math.min(100, this.target + step);
        break;
      case 'ArrowLeft':
      case 'ArrowDown':
        target = Math.max(0, this.target - step);
        break;
      case 'Home':
        target = 0;
        break;
      case 'End':
        target = 100;
        break;
    }
    if (target === null) return;
    event.preventDefault();
    this.markInteracted();
    this.animateTo(target, 0.45);
  }

  protected onFocus(): void {
    // Foco por teclado revela o depois, como o hover.
    if (this.target < 50 && this.handle().nativeElement.matches(':focus-visible')) {
      this.markInteracted();
      this.animateTo(100, 0.9);
    }
  }

  // ---------- Interno ----------

  private bind(): void {
    const { gsap } = this.anim;
    const stage = this.stage().nativeElement;
    const win = this.document.defaultView!;
    const ctx = gsap.context(() => {
      this.follow = gsap.quickTo(this.state, 'p', {
        duration: this.reduced ? 0 : 0.5,
        ease: 'power3.out',
        onUpdate: () => this.apply(),
      });
    }, stage);

    const listeners: Array<[EventTarget, string, EventListener]> = [];
    const on = (target: EventTarget, type: string, fn: EventListener) => {
      target.addEventListener(type, fn, { passive: true });
      listeners.push([target, type, fn]);
    };

    const percentFrom = (e: PointerEvent) => {
      const rect = stage.getBoundingClientRect();
      return Math.min(100, Math.max(0, ((e.clientX - rect.left) / rect.width) * 100));
    };

    if (this.finePointer()) {
      on(stage, 'pointerenter', () => {
        this.markInteracted();
        this.mode = 'intro';
        this.animateTo(100, 0.9, () => {
          if (this.compare()) this.mode = 'compare';
        });
      });
      on(stage, 'pointermove', (e) => {
        if (this.mode !== 'compare') return;
        this.target = percentFrom(e as PointerEvent);
        this.follow?.(this.target);
      });
      on(stage, 'pointerleave', () => {
        this.mode = 'idle';
        this.animateTo(0, 0.6);
      });
    } else {
      let startX = 0;
      let dragging = false;
      let pressed = false;
      on(stage, 'pointerdown', (e) => {
        pressed = true;
        dragging = false;
        startX = (e as PointerEvent).clientX;
      });
      on(stage, 'pointermove', (e) => {
        if (!pressed || !this.compare()) return;
        const pe = e as PointerEvent;
        if (!dragging && Math.abs(pe.clientX - startX) > 8) {
          dragging = true;
          this.markInteracted();
        }
        if (dragging) {
          this.target = percentFrom(pe);
          this.follow?.(this.target);
        }
      });
      on(stage, 'pointerup', () => {
        if (pressed && !dragging) this.zone.run(() => this.toggle());
        pressed = false;
      });
      on(stage, 'pointercancel', () => (pressed = false));

      // Demonstração única para ensinar o gesto (antes → depois → antes).
      if (!this.reduced && 'IntersectionObserver' in win) {
        const io = new IntersectionObserver(
          ([entry]) => {
            if (!entry.isIntersecting) return;
            io.disconnect();
            if (this.interacted()) return;
            gsap
              .timeline({ onUpdate: () => this.apply() })
              .to(this.state, { p: 100, duration: 0.9, ease: 'expo.out', onUpdate: () => this.apply() })
              .to(this.state, { p: 0, duration: 0.7, ease: 'power3.inOut', delay: 0.4, onUpdate: () => this.apply() });
          },
          { threshold: 0.6 },
        );
        io.observe(stage);
        this.destroyRef.onDestroy(() => io.disconnect());
      }
    }

    this.apply();
    this.destroyRef.onDestroy(() => {
      listeners.forEach(([t, type, fn]) => t.removeEventListener(type, fn));
      gsap.killTweensOf(this.state);
      ctx.revert();
    });
  }

  private animateTo(target: number, duration: number, onComplete?: () => void): void {
    const { gsap } = this.anim;
    this.target = target;
    gsap?.killTweensOf(this.state);
    const img = this.afterImg().nativeElement;
    // reduced-motion, ou interação antes do GSAP carregar: troca instantânea
    if (this.reduced || !gsap) {
      this.state.p = target;
      this.apply();
      onComplete?.();
      return;
    }
    gsap.to(this.state, {
      p: target,
      duration,
      ease: target > this.state.p ? 'expo.out' : 'power3.out',
      onUpdate: () => this.apply(),
      onComplete,
    });
    // zoom sutil na troca
    if (target === 100) gsap.fromTo(img, { scale: 1.03 }, { scale: 1, duration: 1.2, ease: 'expo.out' });
  }

  /** Aplica o progresso no DOM direto (sem change detection a cada frame). */
  private apply(): void {
    const p = Math.round(this.state.p * 10) / 10;
    const stage = this.stage().nativeElement;
    const handle = this.handle().nativeElement;
    stage.style.setProperty('--p', String(p));
    stage.classList.toggle('is-after', p >= 50);
    stage.classList.toggle('is-moving', p > 0 && p < 100);
    handle.setAttribute('aria-valuenow', String(Math.round(p)));
    handle.setAttribute('aria-valuetext', p >= 50 ? `Mostrando depois (${Math.round(p)}%)` : `Mostrando antes (${Math.round(100 - p)}%)`);

    const after = p >= 50;
    if (after !== this.showingAfter()) {
      this.zone.run(() => {
        this.showingAfter.set(after);
        this.announcement.set(after ? 'Mostrando depois' : 'Mostrando antes');
      });
    }
  }

  private markInteracted(): void {
    if (!this.interacted()) this.zone.run(() => this.interacted.set(true));
  }
}
