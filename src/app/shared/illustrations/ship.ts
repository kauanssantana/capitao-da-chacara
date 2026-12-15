import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { PauseOffscreen } from '../pause-offscreen.directive';

type Pt = readonly [number, number];

interface Sail {
  d: string;
  hatches: string[];
}

const lerp = (a: number, b: number, f: number) => a + (b - a) * f;
const lerpPt = (a: Pt, b: Pt, f: number): Pt => [lerp(a[0], b[0], f), lerp(a[1], b[1], f)];
const quad = (p0: Pt, c: Pt, p1: Pt, t: number): Pt => [
  (1 - t) ** 2 * p0[0] + 2 * t * (1 - t) * c[0] + t ** 2 * p1[0],
  (1 - t) ** 2 * p0[1] + 2 * t * (1 - t) * c[1] + t ** 2 * p1[1],
];
const r = (n: number) => Math.round(n * 10) / 10;

// Linhas do casco: amurada (topo) e quilha (base)
const DECK: [Pt, Pt, Pt] = [
  [52, 196],
  [200, 214],
  [346, 188],
];
const KEEL: [Pt, Pt, Pt] = [
  [72, 240],
  [200, 262],
  [330, 232],
];

/** Navio de três mastros em traço de gravura (SVG). Balança suavemente se `sway` = true. */
@Component({
  selector: 'app-ship',
  hostDirectives: [PauseOffscreen],
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { 'aria-hidden': 'true', '[class.sway]': 'sway()' },
  template: `
    <svg viewBox="0 0 400 300" focusable="false">
      <g class="boat">
        <!-- cordame -->
        <g class="rigging">
          @for (l of rigging; track $index) {
            <line [attr.x1]="l[0]" [attr.y1]="l[1]" [attr.x2]="l[2]" [attr.y2]="l[3]" />
          }
        </g>

        <!-- mastros -->
        @for (m of masts; track m.x) {
          <line class="mast" [attr.x1]="m.x" y1="206" [attr.x2]="m.x" [attr.y2]="m.top - 4" />
        }

        <!-- vela de ré (latina) e bujarronas -->
        <path class="sail" d="M138 92 L84 150 L86 172 L138 170 Z" />
        <path class="hatch" d="M130 104 L92 152 M124 118 L96 158 M132 140 L100 166" />
        <path class="sail" d="M266 70 L388 160 L306 184 Z" />
        <path class="sail" d="M266 104 L356 168 L290 188 Z" />

        <!-- velas redondas -->
        @for (s of sails; track $index) {
          <path class="sail" [attr.d]="s.d" />
          @for (h of s.hatches; track $index) {
            <path class="hatch" [attr.d]="h" />
          }
        }

        <!-- vergas -->
        @for (y of yards; track $index) {
          <line class="yard" [attr.x1]="y[0]" [attr.y1]="y[1]" [attr.x2]="y[2]" [attr.y2]="y[1]" />
        }

        <!-- flâmulas -->
        @for (m of masts; track m.x) {
          <path
            class="flag"
            [attr.d]="
              'M' +
              m.x +
              ' ' +
              (m.top - 4) +
              ' L' +
              (m.x + 24) +
              ' ' +
              (m.top - 9) +
              ' Q' +
              (m.x + 15) +
              ' ' +
              (m.top - 4) +
              ' ' +
              (m.x + 24) +
              ' ' +
              (m.top + 1) +
              ' Z'
            "
          />
        }

        <!-- gurupés -->
        <line class="mast" x1="330" y1="194" x2="396" y2="156" />

        <!-- casco -->
        <path class="hull" [attr.d]="hullPath" />
        <path class="hull" d="M52 196 L46 170 L104 172 L106 205" />
        <path class="hatch" d="M50 180 L104 182 M58 172 L58 199 M72 172 L72 201 M86 172 L86 203" />
        @for (p of planks; track $index) {
          <path class="plank" [attr.d]="p" />
        }
        @for (h of portholes; track $index) {
          <circle class="porthole" [attr.cx]="h[0]" [attr.cy]="h[1]" r="3.2" />
        }
      </g>

      <!-- mar -->
      @for (w of waves; track $index) {
        <path class="wave" [class.wave--back]="$index === 0" [attr.d]="w" />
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
    .boat {
      transform-origin: 200px 230px;
      transform-box: view-box;
    }
    :host(.sway) .boat {
      animation: sway 7s var(--ease-sea) infinite alternate;
    }
    :host(.is-offscreen) .boat {
      animation-play-state: paused;
    }
    @keyframes sway {
      from {
        transform: rotate(-1.6deg) translateY(2px);
      }
      to {
        transform: rotate(1.4deg) translateY(-3px);
      }
    }
    .rigging line {
      stroke: currentColor;
      stroke-width: 0.6;
      opacity: 0.7;
    }
    .mast {
      stroke: currentColor;
      stroke-width: 3;
      stroke-linecap: round;
    }
    .yard {
      stroke: currentColor;
      stroke-width: 2;
      stroke-linecap: round;
    }
    .sail {
      fill: color-mix(in srgb, currentColor 14%, var(--ink));
      stroke: currentColor;
      stroke-width: 1.2;
      stroke-linejoin: round;
    }
    .hatch,
    .plank {
      fill: none;
      stroke: currentColor;
      stroke-width: 0.6;
      opacity: 0.6;
    }
    .hull {
      fill: var(--ink);
      stroke: currentColor;
      stroke-width: 1.6;
      stroke-linejoin: round;
    }
    .porthole {
      fill: currentColor;
      opacity: 0.85;
    }
    .flag {
      fill: currentColor;
    }
    .wave {
      fill: none;
      stroke: currentColor;
      stroke-width: 1.2;
      stroke-linecap: round;
    }
    .wave--back {
      opacity: 0.5;
    }
  `,
})
export class Ship {
  readonly sway = input(true);

  protected readonly masts = [
    { x: 140, top: 52, scale: 0.86 },
    { x: 204, top: 28, scale: 1 },
    { x: 266, top: 60, scale: 0.84 },
  ];

  protected readonly hullPath =
    `M${DECK[0]} Q${DECK[1]} ${DECK[2]} L${KEEL[2]} Q${KEEL[1]} ${KEEL[0]} Z`.replace(/,/g, ' ');

  protected readonly planks = [0.25, 0.5, 0.75].map((f) => {
    const a = lerpPt(DECK[0], KEEL[0], f);
    const c = lerpPt(DECK[1], KEEL[1], f);
    const b = lerpPt(DECK[2], KEEL[2], f);
    return `M${r(a[0])} ${r(a[1])} Q${r(c[0])} ${r(c[1])} ${r(b[0])} ${r(b[1])}`;
  });

  protected readonly portholes: Pt[] = [0.28, 0.36, 0.44, 0.52, 0.6, 0.68, 0.76].map((t) => {
    const a = lerpPt(DECK[0], KEEL[0], 0.38);
    const c = lerpPt(DECK[1], KEEL[1], 0.38);
    const b = lerpPt(DECK[2], KEEL[2], 0.38);
    const p = quad(a, c, b, t);
    return [r(p[0]), r(p[1])];
  });

  protected readonly yards: [number, number, number][] = [];
  protected readonly sails: Sail[] = [];
  protected readonly rigging: [number, number, number, number][] = [
    [204, 28, 140, 52],
    [204, 28, 266, 60],
    [266, 60, 394, 158],
    [140, 52, 50, 172],
    [204, 28, 386, 160],
  ];

  constructor() {
    for (const m of this.masts) {
      // [y relativo ao topo, meia largura]
      const levels = [
        [14, 22],
        [44, 32],
        [84, 42],
        [128, 46],
      ].map(([dy, w]) => [m.top + dy * m.scale, w * m.scale] as const);

      levels.forEach(([y, w]) => this.yards.push([r(m.x - w - 3), r(y), r(m.x + w + 3)]));

      for (let i = 0; i < levels.length - 1; i++) {
        const [y1, w1] = levels[i];
        const [y2, w2] = levels[i + 1];
        const mid = (y1 + y2) / 2;
        const d =
          `M${r(m.x - w1)} ${r(y1)} L${r(m.x + w1)} ${r(y1)} ` +
          `Q${r(m.x + w2 + 7)} ${r(mid)} ${r(m.x + w2)} ${r(y2)} ` +
          `Q${r(m.x)} ${r(y2 + 9)} ${r(m.x - w2)} ${r(y2)} ` +
          `Q${r(m.x - w2 - 7)} ${r(mid)} ${r(m.x - w1)} ${r(y1)} Z`;
        const hatches = [0.3, 0.55, 0.8].map((f) => {
          const y = lerp(y1, y2, f);
          const w = lerp(w1, w2, f) - 2;
          return `M${r(m.x - w)} ${r(y)} Q${r(m.x)} ${r(y + 8 * f)} ${r(m.x + w)} ${r(y)}`;
        });
        this.sails.push({ d, hatches });
      }

      // ovéns (cabos laterais do mastro até a amurada)
      this.rigging.push([m.x, m.top + 8, m.x - 34, 200], [m.x, m.top + 8, m.x + 30, 200]);
    }
  }

  protected readonly waves = [236, 250, 264, 278].map((y, i) => {
    const amp = 5 - i * 0.6;
    const len = 26 + i * 4;
    let d = `M${-20 + i * 9} ${y}`;
    for (let x = -20 + i * 9; x < 420; x += len) {
      d += ` q${len / 4} ${-amp} ${len / 2} 0 t${len / 2} 0`;
    }
    return d;
  });
}
