import { ChangeDetectionStrategy, Component } from '@angular/core';
import { FOOTER_NAV_ITEMS, OPENING_HOURS, SITE, whatsappUrl } from '../../data/site.data';
import { Icon } from '../../shared/icon/icon';
import { Ship } from '../../shared/illustrations/ship';
import { RopeDivider } from '../../shared/rope-divider/rope-divider';

@Component({
  selector: 'app-footer',
  imports: [Icon, Ship, RopeDivider],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './footer.html',
  styleUrl: './footer.scss',
})
export class Footer {
  protected readonly site = SITE;
  protected readonly nav = FOOTER_NAV_ITEMS;
  protected readonly whatsapp = whatsappUrl();
  protected readonly phones = SITE.phones.map((p) => ({
    ...p,
    whatsappUrl: whatsappUrl(undefined, p.whatsapp),
  }));
  protected readonly year = new Date().getFullYear();
  protected readonly hours = OPENING_HOURS.map((h) => ({
    label: h.label,
    value: h.open ? `${h.open} – ${h.close}` : 'Fechado',
  }));
}
