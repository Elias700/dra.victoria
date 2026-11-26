import { NgOptimizedImage } from '@angular/common';
import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';
import { ImageRevealDirective } from '../../core/animations/image-reveal.directive';
import { RevealDirective } from '../../core/animations/reveal.directive';
import { SplitTextDirective } from '../../core/animations/split-text.directive';
import { ProcedureCase, visibleCases } from '../../core/data/cases';
import { BeforeAfterRevealComponent } from '../../shared/before-after-reveal/before-after-reveal.component';

type Filter = 'todos' | ProcedureCase['area'];

/**
 * Resultados. Só exibe casos com consentConfirmed + enabled (cases.ts).
 * Sem casos confirmados, mostra o bloco "Naturalidade como princípio".
 */
@Component({
  selector: 'app-results',
  imports: [NgOptimizedImage, ImageRevealDirective, RevealDirective, SplitTextDirective, BeforeAfterRevealComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  styleUrl: './results.component.scss',
  templateUrl: './results.component.html',
})
export class ResultsComponent {
  protected readonly allCases = visibleCases();
  protected readonly showFilters = this.allCases.length >= 4;
  protected readonly filter = signal<Filter>('todos');
  protected readonly filters: { id: Filter; label: string }[] = [
    { id: 'todos', label: 'Todos' },
    { id: 'estetica-facial', label: 'Estética Facial' },
    { id: 'odontologia', label: 'Odontologia' },
  ];
  protected readonly cases = computed(() =>
    this.filter() === 'todos' ? this.allCases : this.allCases.filter((c) => c.area === this.filter()),
  );

  protected readonly principles = [
    { title: 'Preservar a expressão', text: 'O rosto continua se movendo, sorrindo e falando como o seu.' },
    { title: 'Respeitar a proporção', text: 'Cada ajuste conversa com o conjunto, nunca com um padrão externo.' },
    { title: 'Saber quando não fazer', text: 'Uma boa indicação também inclui dizer não, ou dizer agora não.' },
  ];
}
