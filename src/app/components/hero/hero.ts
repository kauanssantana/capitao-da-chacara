import {
  afterNextRender,
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  ElementRef,
  inject,
  viewChild,
} from '@angular/core';
import { ratingCountLabel, SITE } from '../../data/site.data';
import { Icon } from '../../shared/icon/icon';
import { HelmWheel } from '../../shared/illustrations/helm-wheel';
import { PauseOffscreen } from '../../shared/pause-offscreen.directive';
import { loadGsap, prefersReducedMotion } from '../../shared/gsap-loader';

@Component({
  selector: 'app-hero',
  imports: [Icon, HelmWheel, PauseOffscreen],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './hero.html',
  styleUrl: './hero.scss',
})
export class Hero {
  protected readonly site = SITE;
  protected readonly stars = [1, 2, 3, 4, 5];
  protected readonly ratingCount = ratingCountLabel;
  protected readonly rating = SITE.rating.value.toLocaleString('pt-BR', {
    minimumFractionDigits: 1,
  });

  private readonly section = viewChild.required<ElementRef<HTMLElement>>('section');
  private readonly wheel = viewChild.required<ElementRef<HTMLElement>>('wheel');
  private readonly content = viewChild.required<ElementRef<HTMLElement>>('content');

  constructor() {
    const destroyRef = inject(DestroyRef);

    // GSAP: o leme gira conforme a página rola e o conteúdo sai de cena suavemente.
    afterNextRender(async () => {
      if (prefersReducedMotion()) return;
      const { gsap } = await loadGsap();
      if (destroyRef.destroyed) return;
      const ctx = gsap.context(() => {
        const trigger = {
          trigger: this.section().nativeElement,
          start: 'top top',
          end: 'bottom top',
          scrub: 0.6,
        };
        gsap.to(this.wheel().nativeElement, {
          rotation: 140,
          ease: 'none',
          scrollTrigger: trigger,
        });
        gsap.to(this.content().nativeElement, {
          y: 90,
          opacity: 0.15,
          ease: 'none',
          scrollTrigger: trigger,
        });
      });
      destroyRef.onDestroy(() => ctx.revert());
    });
  }
}
