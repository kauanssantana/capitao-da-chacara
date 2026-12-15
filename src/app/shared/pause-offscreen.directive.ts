import { afterNextRender, DestroyRef, Directive, ElementRef, inject } from '@angular/core';

/**
 * Marca o elemento com .is-offscreen enquanto ele está fora da tela, para o CSS pausar
 * animações infinitas que ninguém está vendo (ondas, navio).
 */
@Directive({ selector: '[appPauseOffscreen]' })
export class PauseOffscreen {
  constructor() {
    const el = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;
    const destroyRef = inject(DestroyRef);

    afterNextRender(() => {
      if (!('IntersectionObserver' in window)) return;
      const io = new IntersectionObserver((entries) => {
        el.classList.toggle('is-offscreen', !entries[entries.length - 1].isIntersecting);
      });
      io.observe(el);
      destroyRef.onDestroy(() => io.disconnect());
    });
  }
}
