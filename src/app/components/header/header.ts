import {
  afterNextRender,
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  DOCUMENT,
  effect,
  inject,
  signal,
} from '@angular/core';
import { NAV_ITEMS, SITE, whatsappUrl } from '../../data/site.data';
import { Icon } from '../../shared/icon/icon';
import { CompassRose } from '../../shared/illustrations/compass-rose';

@Component({
  selector: 'app-header',
  imports: [Icon, CompassRose],
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    '[class.is-scrolled]': 'scrolled()',
    '[class.is-open]': 'menuOpen()',
    '(window:scroll)': 'onScroll()',
    '(document:keydown.escape)': 'closeMenu()',
  },
  templateUrl: './header.html',
  styleUrl: './header.scss',
})
export class Header {
  protected readonly site = SITE;
  protected readonly nav = NAV_ITEMS;
  protected readonly whatsapp = whatsappUrl();

  protected readonly scrolled = signal(false);
  protected readonly menuOpen = signal(false);
  protected readonly active = signal('inicio');

  private readonly document = inject(DOCUMENT);

  constructor() {
    const destroyRef = inject(DestroyRef);

    // Trava a rolagem do fundo com o menu do celular aberto
    effect(() => this.document.body.classList.toggle('no-scroll', this.menuOpen()));

    // Destaca no menu a seção que está na tela
    afterNextRender(() => {
      this.onScroll();
      if (!('IntersectionObserver' in window)) return;
      const io = new IntersectionObserver(
        (entries) => {
          for (const e of entries) {
            if (e.isIntersecting) this.active.set(e.target.id);
          }
        },
        { rootMargin: '-45% 0px -50% 0px' },
      );
      for (const item of this.nav) {
        const el = this.document.getElementById(item.target);
        if (el) io.observe(el);
      }
      destroyRef.onDestroy(() => io.disconnect());
    });
  }

  protected onScroll(): void {
    this.scrolled.set((this.document.defaultView?.scrollY ?? 0) > 24);
  }

  protected toggleMenu(): void {
    this.menuOpen.update((open) => !open);
  }

  protected closeMenu(): void {
    this.menuOpen.set(false);
  }
}
