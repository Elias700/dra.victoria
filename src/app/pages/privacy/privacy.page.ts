import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { professional } from '../../core/data/site-content';
import { SeoService } from '../../core/seo/seo.service';

/**
 * Política de Privacidade (LGPD).
 * TODO: texto-base para revisão jurídica — confirmar controlador, canal do encarregado (DPO),
 * prazos de retenção, ferramentas usadas (formulário, analytics) e operadores.
 */
@Component({
  selector: 'app-privacy-page',
  imports: [RouterLink],
  changeDetection: ChangeDetectionStrategy.OnPush,
  styles: `
    .privacy {
      padding-top: calc(var(--header-h) + var(--space-xl));
      padding-bottom: var(--space-section);
    }
    .privacy__body {
      max-width: 46rem;
      display: grid;
      gap: 1.25rem;
      color: var(--color-ink-soft);
    }
    h1 {
      margin-block: 1rem var(--space-l);
      color: var(--color-ink);
    }
    h2 {
      margin-top: var(--space-m);
      font-family: var(--font-serif);
      font-size: var(--fs-h3);
      font-weight: 500;
      color: var(--color-ink);
    }
    ul {
      padding-left: 1.25rem;
      display: grid;
      gap: 0.5rem;
    }
  `,
  template: `
    <article class="privacy container" aria-labelledby="privacy-title">
      <h1 id="privacy-title" class="h2">Política de Privacidade</h1>

      <div class="privacy__body">
        <p>
          Esta política explica como {{ professional.name }} ({{ professional.title }}, {{ professional.croBA }})
          trata os dados pessoais enviados por este site, de acordo com a Lei Geral de Proteção de Dados
          (Lei nº 13.709/2018).
        </p>

        <h2>Quais dados coletamos</h2>
        <p>Pelo formulário de contato, coletamos apenas:</p>
        <ul>
          <li>nome;</li>
          <li>telefone;</li>
          <li>cidade de preferência (Salvador ou Brasília);</li>
          <li>área de interesse e melhor período para contato.</li>
        </ul>
        <p>
          Não pedimos fotos, exames nem informações sobre sua saúde por este site. Dados de saúde são considerados
          sensíveis pela LGPD e só são tratados durante o atendimento, no prontuário, com sigilo profissional.
        </p>

        <h2>Para que usamos</h2>
        <p>
          Exclusivamente para retornar o seu contato e organizar o agendamento da avaliação. Não usamos seus dados
          para publicidade e não os vendemos ou compartilhamos com terceiros para esse fim.
        </p>

        <h2>Base legal</h2>
        <p>
          O tratamento se baseia no seu consentimento, dado ao marcar a caixa de autorização no formulário, e pode
          ser revogado a qualquer momento.
        </p>

        <h2>Imagens</h2>
        <p>
          Imagens de pacientes só são usadas com autorização prévia, específica e por escrito, conforme as normas do
          Conselho Federal de Odontologia. A autorização pode ser revogada a qualquer momento.
        </p>

        <h2>Por quanto tempo guardamos</h2>
        <p>
          Os dados de contato são mantidos pelo tempo necessário para o agendamento e excluídos quando deixarem de
          ser necessários, salvo obrigação legal. <!-- TODO: definir prazo -->
        </p>

        <h2>Seus direitos</h2>
        <p>
          Você pode pedir acesso, correção, exclusão dos seus dados ou revogar o consentimento a qualquer momento
          pelos canais de contato informados no site. <!-- TODO: e-mail do encarregado de dados -->
        </p>

        <h2>Cookies</h2>
        <p>
          Este site não usa cookies de publicidade. Uma preferência local (cidade escolhida) pode ser guardada no seu
          navegador apenas para facilitar a navegação.
        </p>

        <p><a routerLink="/">Voltar para o início</a></p>
      </div>
    </article>
  `,
})
export class PrivacyPage {
  protected readonly professional = professional;

  constructor() {
    const seo = inject(SeoService);
    seo.update({
      title: 'Política de Privacidade | Drª. Victoria Da Rocha',
      description:
        'Como a Drª. Victoria Da Rocha, cirurgiã-dentista em Salvador e Brasília, trata os dados enviados pelo site, de acordo com a LGPD.',
      path: '/politica-de-privacidade',
    });
    seo.setJsonLd('home', null);
  }
}
