import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { Icon } from '../icon/icon';
import { Reveal } from '../reveal.directive';

/**
 * Divisor de seção: corda náutica com medalhão no centro.
 * Tem altura zero e fica exatamente na emenda entre duas seções.
 *
 * Uso: <app-rope-divider ornament="anchor" />
 */
@Component({
  selector: 'app-rope-divider',
  imports: [Icon],
  hostDirectives: [Reveal],
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { 'aria-hidden': 'true' },
  template: `
    <span class="rope rope--left"></span>
    <span class="medal"><app-icon [name]="ornament()" /></span>
    <span class="rope rope--right"></span>
  `,
  styleUrl: './rope-divider.scss',
})
export class RopeDivider {
  readonly ornament = input<'anchor' | 'helm' | 'compass'>('anchor');
}
