import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';

/**
 * Roda de leme em estilo gravura (SVG).
 * A cor vem de `color` (currentColor); o "nanquim" das hachuras de --ink.
 * `hub` define o raio do miolo (0–60), útil para colocar o logo dentro.
 */
@Component({
  selector: 'app-helm-wheel',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { 'aria-hidden': 'true' },
  template: `
    <svg viewBox="-112 -112 224 224" focusable="false">
      <!-- manoplas + raios -->
      @for (a of spokes; track a) {
        <g [attr.transform]="'rotate(' + a + ')'">
          <rect
            class="fill"
            x="-3.2"
            [attr.y]="-80"
            width="6.4"
            [attr.height]="80 - hub()"
            rx="1.5"
          />
          <line class="ink" x1="0" [attr.y1]="-hub() - 4" x2="0" y2="-76" />
          @if (bulgeY(); as by) {
            <ellipse class="fill" cx="0" [attr.cy]="by" rx="5.6" ry="10" />
            <ellipse class="ink" cx="0" [attr.cy]="by" rx="2.4" ry="7" />
          }
          <path
            class="fill"
            d="M-3.6 -82 L-3.6 -87 Q-6.2 -91.5 -4.6 -96 L-4.6 -99.5 A5.6 5.6 0 1 1 4.6 -99.5 L4.6 -96 Q6.2 -91.5 3.6 -87 L3.6 -82 Z"
          />
          <line class="ink" x1="0" y1="-85" x2="0" y2="-97" />
          <line class="ink" x1="-3.4" y1="-89" x2="3.4" y2="-89" />
        </g>
      }

      <!-- aro -->
      <circle class="rim" r="78" />
      <circle class="rim-grain" r="78" />
      <circle class="line" r="73.2" />
      <circle class="line" r="82.8" />
      @for (a of spokes; track a) {
        <circle
          class="rivet"
          [attr.cx]="78 * sin(a + 22.5)"
          [attr.cy]="-78 * cos(a + 22.5)"
          r="2.1"
        />
      }

      <!-- miolo -->
      <circle class="hub" [attr.r]="hub()" />
      <circle class="line" [attr.r]="hub() - 5" />
      @for (a of spokes; track a) {
        <circle
          class="rivet"
          [attr.cx]="(hub() - 2.6) * sin(a)"
          [attr.cy]="-(hub() - 2.6) * cos(a)"
          r="1.4"
        />
      }
    </svg>
  `,
  styles: `
    :host {
      display: block;
      color: var(--gold-500);
      --ink: var(--navy-950);
    }
    svg {
      width: 100%;
      height: 100%;
      overflow: visible;
    }
    .fill {
      fill: currentColor;
    }
    .ink {
      stroke: var(--ink);
      stroke-width: 1;
      stroke-linecap: round;
      opacity: 0.55;
    }
    .rim {
      fill: none;
      stroke: currentColor;
      stroke-width: 9;
    }
    .rim-grain {
      fill: none;
      stroke: var(--ink);
      stroke-width: 7;
      stroke-dasharray: 1 5;
      opacity: 0.3;
    }
    .line {
      fill: none;
      stroke: currentColor;
      stroke-width: 1;
    }
    .rivet {
      fill: var(--ink);
      stroke: currentColor;
      stroke-width: 0.8;
    }
    .hub {
      fill: var(--ink);
      stroke: currentColor;
      stroke-width: 3;
    }
  `,
})
export class HelmWheel {
  readonly hub = input(22);

  protected readonly spokes = [0, 45, 90, 135, 180, 225, 270, 315];

  /** Posição do "bojo" torneado no meio do raio (some se o miolo for grande) */
  protected readonly bulgeY = computed(() =>
    this.hub() < 50 ? -(this.hub() + (74 - this.hub()) / 2) : null,
  );

  protected sin(deg: number): number {
    return Math.sin((deg * Math.PI) / 180);
  }

  protected cos(deg: number): number {
    return Math.cos((deg * Math.PI) / 180);
  }
}
