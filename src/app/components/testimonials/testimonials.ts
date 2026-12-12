import {
  afterNextRender,
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  ElementRef,
  inject,
  viewChild,
} from '@angular/core';
import { SITE, TESTIMONIALS } from '../../data/site.data';
import { Icon } from '../../shared/icon/icon';
import { prefersReducedMotion } from '../../shared/gsap-loader';
import { Reveal } from '../../shared/reveal.directive';
import { SectionTitle } from '../../shared/section-title/section-title';

@Component({
  selector: 'app-testimonials',
  imports: [Icon, Reveal, SectionTitle],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './testimonials.html',
  styleUrl: './testimonials.scss',
})
export class Testimonials {
  protected readonly testimonials = TESTIMONIALS;
  protected readonly site = SITE;
  protected readonly rating = SITE.rating.value.toLocaleString('pt-BR', {
    minimumFractionDigits: 1,
  });

  private readonly swiperEl = viewChild.required<ElementRef<HTMLElement>>('swiper');
  private readonly prevEl = viewChild.required<ElementRef<HTMLElement>>('prev');
  private readonly nextEl = viewChild.required<ElementRef<HTMLElement>>('next');
  private readonly paginationEl = viewChild.required<ElementRef<HTMLElement>>('pagination');

  protected stars(n: number): number[] {
    return Array.from({ length: n }, (_, i) => i);
  }

  constructor() {
    const destroyRef = inject(DestroyRef);

    // Swiper carregado sob demanda, só no navegador
    afterNextRender(async () => {
      const [{ default: Swiper }, { A11y, Autoplay, Keyboard, Navigation, Pagination }] =
        await Promise.all([import('swiper'), import('swiper/modules')]);

      const swiper = new Swiper(this.swiperEl().nativeElement, {
        modules: [A11y, Autoplay, Keyboard, Navigation, Pagination],
        slidesPerView: 1,
        spaceBetween: 20,
        rewind: true,
        grabCursor: true,
        autoplay: prefersReducedMotion()
          ? false
          : { delay: 6500, pauseOnMouseEnter: true, disableOnInteraction: false },
        keyboard: { enabled: true, onlyInViewport: true },
        navigation: { prevEl: this.prevEl().nativeElement, nextEl: this.nextEl().nativeElement },
        pagination: { el: this.paginationEl().nativeElement, clickable: true },
        a11y: {
          prevSlideMessage: 'Depoimento anterior',
          nextSlideMessage: 'Próximo depoimento',
          paginationBulletMessage: 'Ir para o depoimento {{index}}',
          slideLabelMessage: 'Depoimento {{index}} de {{slidesLength}}',
        },
        breakpoints: {
          768: { slidesPerView: 2, spaceBetween: 24 },
          1100: { slidesPerView: 3, spaceBetween: 28 },
        },
      });

      destroyRef.onDestroy(() => swiper.destroy(true, true));
    });
  }
}
