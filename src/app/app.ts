import { ChangeDetectionStrategy, Component, DOCUMENT, inject } from '@angular/core';
import { BookBar } from './components/book-bar/book-bar';
import { Faq } from './components/faq/faq';
import { Footer } from './components/footer/footer';
import { Gallery } from './components/gallery/gallery';
import { Header } from './components/header/header';
import { Hero } from './components/hero/hero';
import { Highlights } from './components/highlights/highlights';
import { LocationSection } from './components/location/location';
import { Mission } from './components/mission/mission';
import { Origin } from './components/origin/origin';
import { Pricing } from './components/pricing/pricing';
import { Services } from './components/services/services';
import { Team } from './components/team/team';
import { Testimonials } from './components/testimonials/testimonials';
import { WhatsappFloat } from './components/whatsapp-float/whatsapp-float';
import { BackToTop } from './components/back-to-top/back-to-top';
import { OPENING_HOURS, PAYMENT_METHODS, SITE } from './data/site.data';
import { RopeDivider } from './shared/rope-divider/rope-divider';

@Component({
  selector: 'app-root',
  imports: [
    Header,
    Hero,
    Origin,
    Pricing,
    Mission,
    Services,
    Gallery,
    Highlights,
    Team,
    Testimonials,
    Faq,
    LocationSection,
    Footer,
    WhatsappFloat,
    BackToTop,
    BookBar,
    RopeDivider,
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <a class="skip-link" href="#conteudo">Pular para o conteúdo</a>
    <app-header />

    <main id="conteudo">
      <app-hero />
      <app-origin />
      <app-rope-divider ornament="anchor" />
      <app-mission />
      <app-rope-divider ornament="helm" />
      <app-services />
      <app-rope-divider ornament="compass" />
      <app-pricing />
      <app-rope-divider ornament="anchor" />
      <app-gallery />
      <app-rope-divider ornament="helm" />
      <app-highlights />
      <app-rope-divider ornament="compass" />
      <app-team />
      <app-rope-divider ornament="anchor" />
      <app-testimonials />
      <app-rope-divider ornament="helm" />
      <app-faq />
      <app-rope-divider ornament="compass" />
      <app-location />
    </main>

    <app-footer />
    <app-back-to-top />
    <app-whatsapp-float />
    <app-book-bar />
  `,
})
export class App {
  constructor() {
    addStructuredData(inject(DOCUMENT));
  }
}

/**
 * Dados estruturados (schema.org) para o Google entender que é uma barbearia,
 * com endereço, telefone e horários. Gerado a partir de src/app/data/site.data.ts.
 */
function addStructuredData(doc: Document): void {
  if (doc.getElementById('ld-barbershop')) return;

  const dayNames = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
  const data = {
    '@context': 'https://schema.org',
    '@type': 'BarberShop',
    name: SITE.name,
    image: 'img/og-image.jpg',
    logo: 'img/logo-640.webp',
    telephone: SITE.phones.map((p) => `+55 ${p.display.replace(/[()]/g, '')}`),
    priceRange: '$$',
    currenciesAccepted: 'BRL',
    paymentAccepted: PAYMENT_METHODS.map((p) => p.label).join(', '),
    amenityFeature: ['Wi-fi', 'Estacionamento conveniado', 'Acessibilidade', 'Atende crianças'].map(
      (name) => ({ '@type': 'LocationFeatureSpecification', name, value: true }),
    ),
    address: {
      '@type': 'PostalAddress',
      streetAddress: SITE.address.street,
      addressLocality: SITE.address.city,
      addressRegion: SITE.address.state,
      postalCode: SITE.address.zip,
      addressCountry: 'BR',
    },
    openingHoursSpecification: OPENING_HOURS.filter((h) => h.open).map((h) => ({
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: h.days.map((d) => dayNames[d]),
      opens: h.open,
      closes: h.close,
    })),
    sameAs: [SITE.social.instagram, SITE.social.facebook],
  };

  const script = doc.createElement('script');
  script.id = 'ld-barbershop';
  script.type = 'application/ld+json';
  script.textContent = JSON.stringify(data);
  doc.head.appendChild(script);
}
