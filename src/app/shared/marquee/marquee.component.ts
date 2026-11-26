import { ChangeDetectionStrategy, Component, input } from '@angular/core';

/**
 * Faixa de palavras em movimento lento e contínuo (CSS puro, decorativa).
 * Parada com prefers-reduced-motion. O conteúdo é duplicado para o loop.
 */
@Component({
  selector: 'app-marquee',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { 'aria-hidden': 'true', '[class.is-dark]': 'tone() === "dark"' },
  styles: `
    :host {
      display: block;
      overflow: hidden;
      padding-block: clamp(1.25rem, 3vw, 2.25rem);
      border-block: 1px solid var(--color-line);
      color: var(--color-ink);
    }
    :host(.is-dark) {
      background: var(--color-cocoa);
      color: var(--color-on-dark-soft);
      border-color: var(--color-line-dark);
    }
    .track {
      display: flex;
      width: max-content;
      animation: marquee 48s linear infinite;
    }
    .group {
      display: flex;
      flex: none;
    }
    .word {
      font-family: var(--font-serif);
      font-size: clamp(1.75rem, 1.2rem + 2vw, 3rem);
      font-style: italic;
      white-space: nowrap;
      padding-inline: clamp(1.25rem, 2.5vw, 2.5rem);
    }
    .dot {
      align-self: center;
      width: 6px;
      height: 6px;
      border-radius: 50%;
      background: var(--color-champagne);
    }
    @keyframes marquee {
      to {
        transform: translateX(-50%);
      }
    }
    @media (prefers-reduced-motion: reduce) {
      .track {
        animation: none;
      }
    }
  `,
  template: `
    <div class="track">
      @for (copy of [0, 1]; track copy) {
        <div class="group">
          @for (word of words(); track word) {
            <span class="word">{{ word }}</span>
            <span class="dot"></span>
          }
        </div>
      }
    </div>
  `,
})
export class MarqueeComponent {
  readonly words = input.required<string[]>();
  readonly tone = input<'light' | 'dark'>('light');
}
