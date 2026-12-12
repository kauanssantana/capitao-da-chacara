import { ChangeDetectionStrategy, Component } from '@angular/core';
import { SERVICES, SITE } from '../../data/site.data';
import { Icon } from '../../shared/icon/icon';
import { Reveal } from '../../shared/reveal.directive';
import { SectionTitle } from '../../shared/section-title/section-title';

@Component({
  selector: 'app-services',
  imports: [Icon, Reveal, SectionTitle],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './services.html',
  styleUrl: './services.scss',
})
export class Services {
  protected readonly services = SERVICES;
  protected readonly bookingUrl = SITE.bookingUrl;
}
