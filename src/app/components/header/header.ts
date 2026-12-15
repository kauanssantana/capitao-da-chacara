import {
  afterNextRender,
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  DOCUMENT,
  effect,
  ElementRef,
  inject,
  signal,
  viewChild,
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
    '(document:keydown.escape)': 'onEscape()',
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
  private readonly drawer = viewChild.required<ElementRef<HTMLElement>>('drawer');
  private readonly burger = viewChild.required<ElementRef<HTMLElement>>('burger');

  constructor() {
    const destroyRef = inject(DestroyRef);

    // Trava a rolagem do fundo com o menu do celular aberto
    effect(() => this.document.body.classList.toggle('no-scroll', this.menuOpen()));

    afterNextRender(() => {
      const onScroll = () => this.scrolled.set(window.scrollY > 24);
      onScroll();
      window.addEventListener('scroll', onScroll, { passive: true });

      // Ao virar o aparelho/alargar a janela o menu do celular some: fecha para destravar a página
      const desktop = matchMedia('(min-width: 1024px)');
      const onDesktop = () => desktop.matches && this.menuOpen.set(false);
      desktop.addEventListener('change', onDesktop);

      destroyRef.onDestroy(() => {
        window.removeEventListener('scroll', onScroll);
        desktop.removeEventListener('change', onDesktop);
      });

      // Destaca no menu a seção que está na tela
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

  protected toggleMenu(): void {
    this.menuOpen.update((open) => !open);
  }

  /** Fecha o menu e, se o foco estava dentro dele, devolve ao botão que o abriu */
  protected onEscape(): void {
    if (!this.menuOpen()) return;
    const inside = this.drawer().nativeElement.contains(this.document.activeElement);
    this.closeMenu();
    if (inside) this.burger().nativeElement.focus();
  }

  protected closeMenu(): void {
    this.menuOpen.set(false);
  }
}
