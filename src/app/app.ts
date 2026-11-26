import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { FooterComponent } from './shared/footer/footer.component';
import { HeaderComponent } from './shared/header/header.component';
import { WhatsappFabComponent } from './shared/whatsapp-fab/whatsapp-fab.component';

/** Shell. As animações (GSAP/Lenis) são carregadas sob demanda pela primeira seção que precisar. */
@Component({
  selector: 'app-root',
  imports: [RouterOutlet, HeaderComponent, FooterComponent, WhatsappFabComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <a class="skip-link" href="#conteudo">Pular para o conteúdo</a>
    <app-header />
    <main id="conteudo" tabindex="-1">
      <router-outlet />
    </main>
    <app-footer />
    <app-whatsapp-fab />
  `,
})
export class App {}
