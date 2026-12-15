import { ChangeDetectionStrategy, Component } from '@angular/core';
import { FAQ, whatsappUrl } from '../../data/site.data';
import { Icon } from '../../shared/icon/icon';
import { Reveal } from '../../shared/reveal.directive';
import { SectionTitle } from '../../shared/section-title/section-title';

/** Perguntas frequentes. Usa <details> nativo: abre com teclado e funciona até sem JavaScript. */
@Component({
  selector: 'app-faq',
  imports: [Icon, Reveal, SectionTitle],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './faq.html',
  styleUrl: './faq.scss',
})
export class Faq {
  protected readonly faq = FAQ;
  protected readonly whatsapp = whatsappUrl('Olá, Capitão! Estou no site e fiquei com uma dúvida:');
}
