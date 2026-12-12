import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { Icon, IconName } from '../icon/icon';
import { Reveal } from '../reveal.directive';

/**
 * Cabeçalho padrão de seção: sobretítulo náutico + título + texto de apoio.
 *
 * <app-section-title eyebrow="Diário de bordo" [titleId]="'origem-titulo'">
 *   Por que <em>náutico?</em>
 *   <p lead>Texto de apoio…</p>
 * </app-section-title>
 */
@Component({
  selector: 'app-section-title',
  imports: [Icon, Reveal],
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    '[class.is-start]': 'align() === "start"',
    '[class.is-dark]': 'tone() === "dark"',
  },
  template: `
    <p class="eyebrow st__eyebrow" appReveal="fade">
      <span class="st__rule"></span>
      <app-icon [name]="icon()" />
      {{ eyebrow() }}
      <span class="st__rule st__rule--end"></span>
    </p>
    <h2 class="st__title" [id]="titleId()" appReveal [revealDelay]="100">
      <ng-content />
    </h2>
    <div class="st__lead" appReveal [revealDelay]="200">
      <ng-content select="[lead]" />
    </div>
  `,
  styleUrl: './section-title.scss',
})
export class SectionTitle {
  readonly eyebrow = input.required<string>();
  readonly titleId = input<string>();
  readonly icon = input<IconName>('anchor');
  readonly align = input<'center' | 'start'>('center');
  /** "dark" = texto marinho, para seções de fundo claro */
  readonly tone = input<'light' | 'dark'>('light');
}
