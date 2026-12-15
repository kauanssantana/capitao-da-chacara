import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';
import { GALLERY, SITE } from '../../data/site.data';
import { GalleryItem } from '../../data/site.models';
import { Icon } from '../../shared/icon/icon';
import { PhotoPlaceholder } from '../../shared/photo-placeholder/photo-placeholder';
import { Reveal } from '../../shared/reveal.directive';
import { SectionTitle } from '../../shared/section-title/section-title';

type Tab = GalleryItem['category'];

/**
 * Largura que a foto ocupa em cada tamanho do grid (já contando o corte do object-fit),
 * para o navegador escolher o arquivo mais leve. Acompanha as alturas de gallery.scss.
 */
const SIZES = {
  normal: '(min-width: 1024px) 340px, (min-width: 768px) 310px, max(50vw, 240px)',
  tall: '(min-width: 1024px) 430px, (min-width: 768px) 390px, max(50vw, 320px)',
  wide: '(min-width: 768px) 630px, 100vw',
  large: '(min-width: 768px) 630px, 100vw',
};

@Component({
  selector: 'app-gallery',
  imports: [Icon, PhotoPlaceholder, Reveal, SectionTitle],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './gallery.html',
  styleUrl: './gallery.scss',
})
export class Gallery {
  protected readonly site = SITE;
  protected readonly sizes = SIZES;
  protected readonly tabs: { id: Tab; label: string }[] = [
    { id: 'casa', label: 'A Casa' },
    { id: 'trabalho', label: 'Trabalhos' },
  ];

  /** Quantos trabalhos aparecem antes do botão "Ver mais trabalhos" */
  protected readonly preview = 16;

  protected readonly tab = signal<Tab>('casa');
  protected readonly expanded = signal(false);
  private readonly all = computed(() => GALLERY.filter((g) => g.category === this.tab()));
  protected readonly items = computed(() =>
    this.expanded() ? this.all() : this.all().slice(0, this.preview),
  );
  protected readonly hidden = computed(() => this.all().length - this.items().length);

  protected select(tab: Tab): void {
    this.tab.set(tab);
  }

  protected showMore(): void {
    this.expanded.set(true);
  }

  /** Setas esquerda/direita alternam as abas (padrão de acessibilidade de tabs) */
  protected onKey(event: KeyboardEvent): void {
    if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
    const i = this.tabs.findIndex((t) => t.id === this.tab());
    const next =
      this.tabs[(i + (event.key === 'ArrowRight' ? 1 : -1) + this.tabs.length) % this.tabs.length];
    this.select(next.id);
    (event.currentTarget as HTMLElement).querySelector<HTMLElement>(`#tab-${next.id}`)?.focus();
  }
}
