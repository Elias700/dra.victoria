import { DOCUMENT } from '@angular/common';
import {
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  ElementRef,
  Injector,
  NgZone,
  afterNextRender,
  inject,
  signal,
  viewChild,
} from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { ScrollAnimationService } from '../../core/animations/scroll-animation.service';
import { navLinks, professional } from '../../core/data/site-content';

@Component({
  selector: 'app-header',
  imports: [RouterLink],
  changeDetection: ChangeDetectionStrategy.OnPush,
  styleUrl: './header.component.scss',
  host: { '(document:keydown.escape)': 'closeMenu(true)' },
  templateUrl: './header.component.html',
})
export class HeaderComponent {
  private readonly anim = inject(ScrollAnimationService);
  private readonly router = inject(Router);
  private readonly document = inject(DOCUMENT);
  private readonly injector = inject(Injector);

  protected readonly links = navLinks;
  protected readonly professional = professional;
  protected readonly menuOpen = signal(false);

  private readonly bar = viewChild.required<ElementRef<HTMLElement>>('bar');
  private readonly toggle = viewChild.required<ElementRef<HTMLButtonElement>>('toggle');
  private readonly panel = viewChild.required<ElementRef<HTMLElement>>('panel');

  constructor() {
    const zone = inject(NgZone);
    const destroyRef = inject(DestroyRef);

    // Header: fica sólido depois do topo, some ao rolar para baixo e volta ao rolar para cima.
    afterNextRender(() => {
      const win = this.document.defaultView!;
      const el = this.bar().nativeElement;
      let lastY = win.scrollY;
      let ticking = false;

      const update = () => {
        ticking = false;
        const y = win.scrollY;
        el.classList.toggle('is-solid', y > 40);
        const goingDown = y > lastY + 4;
        const goingUp = y < lastY - 4;
        if (!this.menuOpen()) {
          if (goingDown && y > win.innerHeight * 0.6) el.classList.add('is-hidden');
          else if (goingUp || y < 40) el.classList.remove('is-hidden');
        }
        if (goingDown || goingUp) lastY = y;
      };

      const onScroll = () => {
        if (!ticking) {
          ticking = true;
          win.requestAnimationFrame(update);
        }
      };

      zone.runOutsideAngular(() => win.addEventListener('scroll', onScroll, { passive: true }));
      update();
      destroyRef.onDestroy(() => win.removeEventListener('scroll', onScroll));
    });
  }

  protected onNavClick(event: MouseEvent, href: string): void {
    this.closeMenu(false);
    if (this.router.url.split('#')[0] !== '/' && this.router.url !== '') return; // outra página: navegação normal
    event.preventDefault();
    this.anim.scrollToHash(href.replace('/', ''));
  }

  protected toggleMenu(): void {
    if (this.menuOpen()) {
      this.closeMenu(true);
      return;
    }
    this.menuOpen.set(true);
    this.anim.lockScroll(true);
    this.bar().nativeElement.classList.remove('is-hidden');
    // depois do render (o painel deixa de ser inert), foca o primeiro link
    afterNextRender(() => this.panel().nativeElement.querySelector<HTMLElement>('a')?.focus(), {
      injector: this.injector,
    });
  }

  closeMenu(restoreFocus: boolean): void {
    if (!this.menuOpen()) return;
    this.menuOpen.set(false);
    this.anim.lockScroll(false);
    if (restoreFocus) this.toggle().nativeElement.focus();
  }

  /** Mantém o foco dentro do menu aberto (botão + links). */
  protected trapFocus(event: KeyboardEvent): void {
    if (!this.menuOpen() || event.key !== 'Tab') return;
    const focusables = [
      this.toggle().nativeElement,
      ...Array.from(this.panel().nativeElement.querySelectorAll<HTMLElement>('a, button')),
    ];
    const first = focusables[0];
    const last = focusables[focusables.length - 1];
    const active = this.document.activeElement;
    if (event.shiftKey && active === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && active === last) {
      event.preventDefault();
      first.focus();
    }
  }
}
