import { ChangeDetectionStrategy, Component } from '@angular/core';

interface Point {
  angle: number;
  length: number;
  width: number;
}

/** Desenha as marcas do aro num único path (do raio `inner` até 90) */
function ticksPath(include: (i: number) => boolean, inner: number): string {
  let d = '';
  for (let i = 0; i < 72; i++) {
    if (!include(i)) continue;
    const a = (i * 5 * Math.PI) / 180;
    const at = (radius: number) =>
      `${(Math.sin(a) * radius).toFixed(2)} ${(-Math.cos(a) * radius).toFixed(2)}`;
    d += `M${at(inner)}L${at(90)}`;
  }
  return d;
}

/**
 * Rosa dos ventos em estilo gravura (SVG).
 * A estrela fica no grupo .rose-star, para ser animada (GSAP) pelo componente pai.
 */
@Component({
  selector: 'app-compass-rose',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { 'aria-hidden': 'true' },
  template: `
    <svg viewBox="-100 -100 200 200" focusable="false">
      <circle class="face" r="96" />
      <circle class="line" r="96" />
      <circle class="line" r="90" />
      <circle class="line thin" r="62" />
      <path class="tick" [attr.d]="minorTicks" />
      <path class="tick major" [attr.d]="majorTicks" />
      @for (c of cardinals; track c.label) {
        <text class="label" [attr.x]="c.x" [attr.y]="c.y">{{ c.label }}</text>
      }

      <g class="rose-star">
        @for (p of points; track p.angle) {
          <g [attr.transform]="'rotate(' + p.angle + ')'">
            <path
              class="half-a"
              [attr.d]="'M0 0 L0 ' + -p.length + ' L' + -p.width + ' ' + -p.width + ' Z'"
            />
            <path
              class="half-b"
              [attr.d]="'M0 0 L0 ' + -p.length + ' L' + p.width + ' ' + -p.width + ' Z'"
            />
          </g>
        }
        <circle class="center" r="6" />
        <circle class="center-dot" r="2.2" />
      </g>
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
    .face {
      fill: color-mix(in srgb, var(--ink) 55%, transparent);
    }
    .line {
      fill: none;
      stroke: currentColor;
      stroke-width: 1.2;
    }
    .thin {
      stroke-width: 0.6;
      stroke-dasharray: 2 3;
    }
    .tick {
      stroke: currentColor;
      stroke-width: 0.7;
    }
    .major {
      stroke-width: 1.4;
    }
    .label {
      fill: currentColor;
      font-family: var(--font-display);
      font-weight: 700;
      font-size: 13px;
      text-anchor: middle;
      dominant-baseline: central;
    }
    .half-a {
      fill: currentColor;
      stroke: currentColor;
      stroke-width: 0.6;
      stroke-linejoin: round;
    }
    .half-b {
      fill: var(--ink);
      stroke: currentColor;
      stroke-width: 0.8;
      stroke-linejoin: round;
    }
    .center {
      fill: var(--ink);
      stroke: currentColor;
      stroke-width: 1.4;
    }
    .center-dot {
      fill: currentColor;
    }
    .rose-star {
      transform-origin: 0 0;
      transform-box: view-box;
    }
  `,
})
export class CompassRose {
  // 72 marcas, uma a cada 5°; a cada 30° uma maior
  protected readonly minorTicks = ticksPath((i) => i % 6 !== 0, 85);
  protected readonly majorTicks = ticksPath((i) => i % 6 === 0, 80);

  protected readonly cardinals = [
    { label: 'N', x: 0, y: -71 },
    { label: 'L', x: 71, y: 0 },
    { label: 'S', x: 0, y: 71 },
    { label: 'O', x: -71, y: 0 },
  ];

  // menores primeiro, para as pontas principais ficarem por cima
  protected readonly points: Point[] = [
    ...[22.5, 67.5, 112.5, 157.5, 202.5, 247.5, 292.5, 337.5].map((angle) => ({
      angle,
      length: 34,
      width: 5,
    })),
    ...[45, 135, 225, 315].map((angle) => ({ angle, length: 46, width: 8 })),
    ...[0, 90, 180, 270].map((angle) => ({ angle, length: 60, width: 11 })),
  ];
}
