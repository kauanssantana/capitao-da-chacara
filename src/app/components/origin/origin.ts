import {
  afterNextRender,
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  ElementRef,
  inject,
  viewChild,
} from '@angular/core';
import { Icon, IconName } from '../../shared/icon/icon';
import { CompassRose } from '../../shared/illustrations/compass-rose';
import { PhotoPlaceholder } from '../../shared/photo-placeholder/photo-placeholder';
import { Reveal } from '../../shared/reveal.directive';
import { SectionTitle } from '../../shared/section-title/section-title';
import { loadGsap, prefersReducedMotion } from '../../shared/gsap-loader';

interface Pillar {
  icon: IconName;
  title: string;
  text: string;
}

@Component({
  selector: 'app-origin',
  imports: [Icon, CompassRose, PhotoPlaceholder, Reveal, SectionTitle],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './origin.html',
  styleUrl: './origin.scss',
})
export class Origin {
  protected readonly pillars: Pillar[] = [
    {
      icon: 'razor',
      title: 'Tradição',
      text: 'Navalha, toalha quente e a técnica da barbearia clássica, feita com calma.',
    },
    {
      icon: 'scissors',
      title: 'Estilo',
      text: 'Degradês, visagismo e o que há de mais atual, sempre sob medida para você.',
    },
    {
      icon: 'users',
      title: 'Tripulação',
      text: 'Resenha alinhada, cerveja gelada e a sensação de estar em casa.',
    },
  ];

  private readonly compass = viewChild.required('compass', { read: ElementRef<HTMLElement> });

  constructor() {
    const destroyRef = inject(DestroyRef);

    // A agulha da bússola "procura o norte" quando a seção entra na tela
    afterNextRender(async () => {
      if (prefersReducedMotion()) return;
      const { gsap } = await loadGsap();
      if (destroyRef.destroyed) return;
      const el = this.compass().nativeElement as HTMLElement;
      const ctx = gsap.context(() => {
        gsap.fromTo(
          el.querySelector('.rose-star'),
          { rotation: -160 },
          {
            rotation: 0,
            duration: 2.6,
            ease: 'elastic.out(1, 0.35)',
            scrollTrigger: { trigger: el, start: 'top 85%' },
          },
        );
        gsap.to(el, {
          rotation: 25,
          ease: 'none',
          scrollTrigger: { trigger: el, start: 'top bottom', end: 'bottom top', scrub: 1 },
        });
      });
      destroyRef.onDestroy(() => ctx.revert());
    });
  }
}
