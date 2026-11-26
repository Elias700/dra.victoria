import { NgOptimizedImage } from '@angular/common';
import { ChangeDetectionStrategy, Component } from '@angular/core';
import { ImageRevealDirective } from '../../core/animations/image-reveal.directive';
import { ParallaxDirective } from '../../core/animations/parallax.directive';
import { RevealDirective } from '../../core/animations/reveal.directive';
import { SplitTextDirective } from '../../core/animations/split-text.directive';
import { professional } from '../../core/data/site-content';

@Component({
  selector: 'app-about',
  imports: [NgOptimizedImage, ImageRevealDirective, ParallaxDirective, RevealDirective, SplitTextDirective],
  changeDetection: ChangeDetectionStrategy.OnPush,
  styleUrl: './about.component.scss',
  template: `
    <section id="sobre" class="about section" aria-labelledby="about-title">
      <div class="about__grid container">
        <div class="about__media">
          <div class="about__frame" appImageReveal revealFrom="top">
            <div class="about__parallax" appParallax [speed]="0.08">
              <img
                ngSrc="about-portrait"
                fill
                sizes="(min-width: 1024px) 38vw, 100vw"
                alt="Retrato da Drª. Victoria Da Rocha, de jaleco branco, em fundo neutro"
              />
            </div>
          </div>
          <p class="about__signature" aria-hidden="true">Victoria</p>
        </div>

        <div class="about__content">
          <h2 id="about-title" class="h2">{{ professional.name }}</h2>
          <!-- TODO: frase em primeira pessoa, confirmar com a Drª. -->
          <p class="about__statement" appSplitText splitMode="scrub">
            Acredito em uma estética que não chama atenção para si: que respeita a sua expressão, a sua história e
            o jeito como você se reconhece no espelho.

          </p>

          <div class="about__text" appReveal>
            <p>
              Cirurgiã-dentista, a Drª. Victoria une odontologia e estética facial a partir de uma mesma convicção:
              menos exagero, mais autenticidade. Cada plano é individual, construído com escuta, técnica e
              honestidade, inclusive para dizer quando um procedimento não é indicado.
            </p>
            <!-- TODO: trajetória profissional (texto aprovado pela Drª.) -->
          </div>

          <dl class="about__facts" appReveal revealChildren=".about__fact">
            <div class="about__fact">
              <dt>Registro</dt>
              <dd>
                {{ professional.title }} · {{ professional.croBA }}
                @if (professional.croDF) {
                  <br />{{ professional.croDF }}
                }
              </dd>
            </div>
            <div class="about__fact">
              <dt>Atuação</dt>
              <dd>{{ professional.specialty ?? professional.practiceArea }} e Odontologia</dd>
            </div>
            <div class="about__fact">
              <dt>Atendimento</dt>
              <dd>Salvador – BA e Brasília – DF</dd>
            </div>
            @if (professional.education.length) {
              <div class="about__fact">
                <dt>Formação</dt>
                <dd>
                  @for (item of professional.education; track item) {
                    <span>{{ item }}</span>
                  }
                </dd>
              </div>
            }
          </dl>
        </div>
      </div>
    </section>
  `,
})
export class AboutComponent {
  protected readonly professional = professional;
}
