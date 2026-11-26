import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { site } from '../../core/data/site-content';
import { buildHomeJsonLd } from '../../core/seo/json-ld';
import { SeoService } from '../../core/seo/seo.service';
import { AboutComponent } from '../../sections/about/about.component';
import { ContactComponent } from '../../sections/contact/contact.component';
import { DentistryComponent } from '../../sections/dentistry/dentistry.component';
import { FacialAestheticsComponent } from '../../sections/facial-aesthetics/facial-aesthetics.component';
import { FaqComponent } from '../../sections/faq/faq.component';
import { HeroComponent } from '../../sections/hero/hero.component';
import { JourneyComponent } from '../../sections/journey/journey.component';
import { LocationsComponent } from '../../sections/locations/locations.component';
import { ManifestoComponent } from '../../sections/manifesto/manifesto.component';
import { ResultsComponent } from '../../sections/results/results.component';
import { TestimonialsComponent } from '../../sections/testimonials/testimonials.component';

/**
 * Home. Hero e manifesto hidratam de imediato (acima da dobra / pin logo no início).
 * O resto usa hidratação incremental: o HTML completo sai no SSR (SEO e leitura sem JS)
 * e o JS de cada bloco só é baixado e hidratado quando o navegador fica ocioso.
 */
@Component({
  selector: 'app-home-page',
  imports: [
    HeroComponent,
    ManifestoComponent,
    FacialAestheticsComponent,
    DentistryComponent,
    AboutComponent,
    JourneyComponent,
    ResultsComponent,
    TestimonialsComponent,
    LocationsComponent,
    FaqComponent,
    ContactComponent,
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <app-hero />
    <app-manifesto />

    @defer (hydrate on idle) {
      <app-facial-aesthetics />
      <app-dentistry />
      <app-about />
      <app-journey />
      <app-results />
      <app-testimonials />
    }

    @defer (hydrate on idle) {
      <app-locations />
      <app-faq />
      <app-contact />
    }
  `,
})
export class HomePage {
  constructor() {
    const seo = inject(SeoService);
    seo.update({ title: site.title, description: site.description, path: '/' });
    seo.setJsonLd('home', buildHomeJsonLd());
  }
}
