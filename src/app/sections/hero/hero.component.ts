import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { ParallaxDirective } from '../../core/animations/parallax.directive';
import { ScrollAnimationService } from '../../core/animations/scroll-animation.service';
import { brand, professional } from '../../core/data/site-content';
import { IconComponent } from '../../shared/icon/icon.component';

/**
 * Hero. A entrada é feita em CSS puro (keyframes), sem esperar o JS:
 * o texto e a imagem pintam no primeiro frame, o que protege o LCP.
 * Depois do carregamento, a imagem ganha parallax suave no desktop.
 *
 * O retrato (LCP) usa <img> nativo com o mesmo srcset gerado pelo loader: o preload fica no topo
 * do <head> (index.html) e o NgOptimizedImage geraria um segundo preload, baixando a foto duas vezes.
 */
@Component({
  selector: 'app-hero',
  imports: [ParallaxDirective, IconComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  styleUrl: './hero.component.scss',
  template: `
    <section id="inicio" class="hero" aria-labelledby="hero-title">
      <div class="hero__grid container">
        <div class="hero__text">
          <p class="hero__slogan display" aria-hidden="true">
            <span class="line"><span class="intro-line" style="--d: 0.2s">{{ brand.sloganLine1 }}</span></span>
            <span class="line"><span class="intro-line" style="--d: 0.32s"><em>Mais</em> autenticidade.</span></span>
          </p>
          <p class="visually-hidden">{{ brand.sloganLine1 }} {{ brand.sloganLine2 }}</p>

          <h1 id="hero-title" class="hero__title intro" style="--d: 0.55s">
            Harmonização facial natural em Salvador e Brasília
          </h1>
          <p class="hero__subtitle intro" style="--d: 0.65s">
            Odontologia &amp; Estética Facial com a {{ professional.name }}
          </p>

          <div class="hero__actions intro" style="--d: 0.75s">
            <a class="btn btn--primary" href="#contato" (click)="go($event, '#contato')">
              Agendar avaliação <app-icon name="arrow" />
            </a>
            <a class="link-line" href="#filosofia" (click)="go($event, '#filosofia')">Conhecer a filosofia</a>
          </div>

          <p class="hero__cro intro" style="--d: 0.85s">{{ professional.title }} · {{ professional.croBA }}</p>
        </div>

        <div class="hero__media">
          <div class="hero__mask">
            <div class="hero__parallax" appParallax [speed]="0.06">
              <img
                src="/images/hero-portrait-1080.webp"
                srcset="/images/hero-portrait-480.webp 480w, /images/hero-portrait-768.webp 768w, /images/hero-portrait-1080.webp 1080w"
                sizes="(min-width: 1024px) 45vw, 100vw"
                width="1086"
                height="1448"
                fetchpriority="high"
                decoding="async"
                alt="Drª. Victoria Da Rocha, cirurgiã-dentista, sentada em seu consultório, de jaleco branco"
              />
            </div>
          </div>
        </div>
      </div>

      <a class="hero__scroll" href="#filosofia" (click)="go($event, '#filosofia')">
        <span class="visually-hidden">Rolar para a filosofia</span>
        <span class="hero__scroll-line" aria-hidden="true"></span>
      </a>
    </section>
  `,
})
export class HeroComponent {
  private readonly anim = inject(ScrollAnimationService);
  protected readonly brand = brand;
  protected readonly professional = professional;

  protected go(event: Event, hash: string): void {
    event.preventDefault();
    this.anim.scrollToHash(hash);
  }
}
