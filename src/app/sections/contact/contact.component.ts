import { DOCUMENT } from '@angular/common';
import {
  ChangeDetectionStrategy,
  Component,
  Injector,
  afterNextRender,
  computed,
  effect,
  inject,
  signal,
} from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { NonNullableFormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { RevealDirective } from '../../core/animations/reveal.directive';
import { SplitTextDirective } from '../../core/animations/split-text.directive';
import { CityService } from '../../core/city.service';
import { ContactNotConfiguredError, ContactService } from '../../core/contact.service';
import { CityId, brand, instagramUrl, locations, professional, whatsappLink } from '../../core/data/site-content';
import { CitySelectorComponent } from '../../shared/city-selector/city-selector.component';
import { IconComponent } from '../../shared/icon/icon.component';

type Status = 'idle' | 'sending' | 'sent' | 'error' | 'not-configured';

@Component({
  selector: 'app-contact',
  imports: [ReactiveFormsModule, RouterLink, RevealDirective, SplitTextDirective, CitySelectorComponent, IconComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  styleUrl: './contact.component.scss',
  templateUrl: './contact.component.html',
})
export class ContactComponent {
  private readonly fb = inject(NonNullableFormBuilder);
  private readonly contact = inject(ContactService);
  private readonly document = inject(DOCUMENT);
  private readonly injector = inject(Injector);
  protected readonly cities = inject(CityService);

  protected readonly brand = brand;
  protected readonly professional = professional;
  protected readonly locations = locations;
  protected readonly instagram = instagramUrl();
  protected readonly whatsappHref = computed(() => whatsappLink(this.cities.location()));

  protected readonly interests = ['Harmonização facial', 'Estética facial', 'Odontologia', 'Ainda não sei, quero orientação'];
  protected readonly periods = ['Manhã', 'Tarde', 'Indiferente'];

  protected readonly form = this.fb.group({
    name: ['', [Validators.required, Validators.minLength(2), Validators.maxLength(80)]],
    phone: ['', [Validators.required, Validators.pattern(/^\(?\d{2}\)?\s?9?\d{4}[-\s]?\d{4}$/)]],
    city: [this.cities.city() as CityId, Validators.required],
    interest: ['', Validators.required],
    period: ['', Validators.required],
    consent: [false, Validators.requiredTrue],
  });

  protected readonly status = signal<Status>('idle');
  protected readonly submitted = signal(false);
  private readonly formStatus = toSignal(this.form.statusChanges, { initialValue: this.form.status });
  protected readonly invalid = computed(() => this.formStatus() === 'INVALID');

  constructor() {
    // Cidade do formulário e seletor global sempre em sincronia, nos dois sentidos.
    effect(() => {
      const city = this.cities.city();
      if (this.form.controls.city.value !== city) this.form.controls.city.setValue(city, { emitEvent: false });
    });
    this.form.controls.city.valueChanges.subscribe((city) => {
      if (city && city !== this.cities.city()) this.cities.select(city);
    });
  }

  protected showError(control: keyof typeof this.form.controls): boolean {
    const c = this.form.controls[control];
    return c.invalid && (c.touched || this.submitted());
  }

  protected async submit(): Promise<void> {
    this.submitted.set(true);
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      // foca o primeiro campo com erro
      afterNextRender(
        () => this.document.querySelector<HTMLElement>('.contact__form [aria-invalid="true"]')?.focus(),
        { injector: this.injector },
      );
      return;
    }
    this.status.set('sending');
    const v = this.form.getRawValue();
    try {
      await this.contact.send({ name: v.name, phone: v.phone, city: v.city, interest: v.interest, period: v.period, consent: true });
      this.status.set('sent');
      this.form.reset({ city: v.city, consent: false });
      this.submitted.set(false);
    } catch (error) {
      this.status.set(error instanceof ContactNotConfiguredError ? 'not-configured' : 'error');
    }
  }
}
