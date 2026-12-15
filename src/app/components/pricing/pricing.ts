import { ChangeDetectionStrategy, Component } from '@angular/core';
import {
  FEATURED_SERVICE,
  formatPrice,
  PAYMENT_METHODS,
  PERKS,
  PRICE_LIST,
  SITE,
  whatsappUrl,
} from '../../data/site.data';
import { Icon } from '../../shared/icon/icon';
import { Reveal } from '../../shared/reveal.directive';
import { SectionTitle } from '../../shared/section-title/section-title';

/** Tabela de preços + agendamento online (AppBarber) + formas de pagamento */
@Component({
  selector: 'app-pricing',
  imports: [Icon, Reveal, SectionTitle],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './pricing.html',
  styleUrl: './pricing.scss',
})
export class Pricing {
  protected readonly groups = PRICE_LIST;
  protected readonly featured = FEATURED_SERVICE;
  protected readonly payments = PAYMENT_METHODS;
  protected readonly perks = PERKS;
  protected readonly bookingUrl = SITE.appBarberUrl;
  protected readonly whatsapp = whatsappUrl(
    'Olá, Capitão! Vi a tabela de preços no site e quero agendar um horário.',
  );
  protected readonly price = formatPrice;
}
