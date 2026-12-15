import {
  afterNextRender,
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  DOCUMENT,
  ElementRef,
  inject,
  signal,
  viewChild,
} from '@angular/core';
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
          #ring
          class="top__progress"
          cx="26"
          cy="26"
          [attr.r]="radius"
          [attr.stroke-dasharray]="circumference"
          [attr.stroke-dashoffset]="circumference"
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

  private readonly document = inject(DOCUMENT);
  private readonly ring = viewChild.required<ElementRef<SVGCircleElement>>('ring');

  constructor() {
    const destroyRef = inject(DestroyRef);

    // No máximo uma atualização por quadro, direto no SVG (sem acionar o Angular a cada rolagem)
    afterNextRender(() => {
      let frame = 0;
      const update = () => {
        frame = 0;
        const max = this.document.documentElement.scrollHeight - window.innerHeight;
        const progress = max > 0 ? Math.min(Math.max(window.scrollY / max, 0), 1) : 0;
        this.visible.set(window.scrollY > window.innerHeight * 0.8);
        this.ring().nativeElement.setAttribute(
          'stroke-dashoffset',
          String(CIRCUMFERENCE * (1 - progress)),
        );
      };
      const onScroll = () => (frame ||= requestAnimationFrame(update));

      update();
      window.addEventListener('scroll', onScroll, { passive: true });
      destroyRef.onDestroy(() => {
        window.removeEventListener('scroll', onScroll);
        cancelAnimationFrame(frame);
      });
    });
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
