import { ChangeDetectionStrategy, Component, DOCUMENT, inject, signal } from '@angular/core';
import { Icon } from '../../shared/icon/icon';
import { prefersReducedMotion } from '../../shared/gsap-loader';

const RADIUS = 24;
const CIRCUMFERENCE = 2 * Math.PI * RADIUS;

/**
 * "Içar âncora": botão de voltar ao topo.
 * Aparece depois do hero; o anel dourado mostra quanto da página já foi navegado.
 */
@Component({
  selector: 'app-back-to-top',
  imports: [Icon],
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    '[class.is-visible]': 'visible()',
    '[class.is-hoisting]': 'hoisting()',
    '(window:scroll)': 'onScroll()',
  },
  template: `
    <button
      type="button"
      class="top"
      aria-label="Içar âncora: voltar ao topo"
      [attr.tabindex]="visible() ? 0 : -1"
      (click)="toTop()"
    >
      <svg class="top__ring" viewBox="0 0 52 52" aria-hidden="true">
        <circle class="top__track" cx="26" cy="26" [attr.r]="radius" />
        <circle
          class="top__progress"
          cx="26"
          cy="26"
          [attr.r]="radius"
          [attr.stroke-dasharray]="circumference"
          [attr.stroke-dashoffset]="circumference * (1 - progress())"
        />
      </svg>
      <span class="top__chain" aria-hidden="true"></span>
      <app-icon name="anchor" class="top__anchor" />
      <span class="top__label" aria-hidden="true">Içar âncora</span>
    </button>
  `,
  styleUrl: './back-to-top.scss',
})
export class BackToTop {
  protected readonly radius = RADIUS;
  protected readonly circumference = CIRCUMFERENCE;
  protected readonly visible = signal(false);
  protected readonly hoisting = signal(false);
  protected readonly progress = signal(0);

  private readonly document = inject(DOCUMENT);

  protected onScroll(): void {
    const win = this.document.defaultView;
    if (!win) return;
    const max = this.document.documentElement.scrollHeight - win.innerHeight;
    this.visible.set(win.scrollY > win.innerHeight * 0.8);
    this.progress.set(max > 0 ? Math.min(win.scrollY / max, 1) : 0);
  }

  protected toTop(): void {
    const win = this.document.defaultView;
    if (!win) return;
    // a âncora sobe primeiro, depois a página acompanha
    this.hoisting.set(true);
    win.setTimeout(() => this.hoisting.set(false), 900);
    win.scrollTo({ top: 0, behavior: prefersReducedMotion() ? 'auto' : 'smooth' });
    // o foco vai para a marca no topo, já que este botão some ao chegar lá
    this.document.querySelector<HTMLElement>('app-header .brand')?.focus({ preventScroll: true });
  }
}
