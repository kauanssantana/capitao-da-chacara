import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';
import { PHOTO_WIDTHS } from '../../data/photo-widths';
import { Icon } from '../icon/icon';

/**
 * Bloco reservado para fotos.
 * - Sem `src`: mostra o bloco tracejado dourado com a legenda do que vai ali.
 * - Com `src`: mostra a foto (use quando as imagens chegarem).
 *
 * Uso: <app-photo-placeholder label="FOTO: fachada da barbearia" hint="Vista da rua" ratio="4 / 5" />
 * Para preencher a altura do pai (grids), passe ratio="".
 */
@Component({
  selector: 'app-photo-placeholder',
  imports: [Icon],
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    '[style.aspect-ratio]': 'ratio() || null',
    '[class.is-fill]': '!ratio()',
  },
  templateUrl: './photo-placeholder.html',
  styleUrl: './photo-placeholder.scss',
})
export class PhotoPlaceholder {
  readonly label = input.required<string>();
  readonly hint = input<string>();
  readonly ratio = input('4 / 3');
  readonly src = input<string>();
  /** Largura ocupada na tela (atributo sizes); ativa as versões menores da foto */
  readonly sizes = input<string>();

  protected readonly srcset = computed(() => {
    const src = this.src();
    const widths = src && this.sizes() ? PHOTO_WIDTHS[src] : undefined;
    if (!src || !widths || widths.length < 2) return null;
    return widths
      .map((w, i) => `${i < widths.length - 1 ? src.replace(/\.webp$/, `-${w}.webp`) : src} ${w}w`)
      .join(', ');
  });

  /** Texto alternativo da foto, sem o prefixo "FOTO:" */
  protected readonly alt = computed(() => this.label().replace(/^FOTO[^:]*:\s*/i, ''));
}
