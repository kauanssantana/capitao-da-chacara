import { ChangeDetectionStrategy, Component } from '@angular/core';
import { whatsappUrl } from '../../data/site.data';
import { Icon } from '../../shared/icon/icon';

/** Botão flutuante do WhatsApp, presente em todas as telas. */
@Component({
  selector: 'app-whatsapp-float',
  imports: [Icon],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <a
      class="wa"
      [href]="url"
      target="_blank"
      rel="noopener"
      aria-label="Falar com o Capitão no WhatsApp"
    >
      <span class="wa__label">Fale com o Capitão</span>
      <span class="wa__btn">
        <span class="wa__pulse" aria-hidden="true"></span>
        <app-icon name="whatsapp" />
      </span>
    </a>
  `,
  styles: `
    :host {
      position: fixed;
      right: clamp(1rem, 3vw, 1.75rem);
      bottom: calc(clamp(1rem, 3vw, 1.75rem) + var(--dock));
      z-index: 40;
      transition: bottom var(--dur) var(--ease-out);
    }

    .wa {
      display: flex;
      align-items: center;
      gap: var(--space-3);
      text-decoration: none;
      /* só o botão redondo recebe o toque; a etiqueta invisível ao lado não */
      pointer-events: none;
    }

    .wa__label {
      padding: 0.5rem 0.9rem;
      font-size: var(--fs-xs);
      font-weight: 600;
      letter-spacing: 0.06em;
      text-transform: uppercase;
      white-space: nowrap;
      color: var(--navy-950);
      background: var(--sand-100);
      border-radius: var(--radius);
      box-shadow: var(--shadow-card);
      opacity: 0;
      transform: translateX(10px);
      pointer-events: none;
      transition:
        opacity var(--dur),
        transform var(--dur) var(--ease-out);
    }

    .wa:hover .wa__label,
    .wa:focus-visible .wa__label {
      opacity: 1;
      transform: none;
    }

    .wa__btn {
      pointer-events: auto;
      position: relative;
      display: grid;
      place-items: center;
      width: 60px;
      height: 60px;
      font-size: 30px;
      color: #fff;
      background: var(--whatsapp);
      border-radius: 50%;
      box-shadow:
        0 0 0 3px var(--navy-950),
        0 0 0 5px var(--gold-500),
        0 12px 28px rgb(0 0 0 / 0.5);
      transition: transform var(--dur) var(--ease-out);
      animation: wa-in 700ms 1.2s var(--ease-out) both;
    }

    .wa:hover .wa__btn {
      transform: scale(1.08) rotate(-8deg);
    }

    .wa__pulse {
      position: absolute;
      inset: 0;
      border-radius: 50%;
      background: var(--whatsapp);
      animation: wa-pulse 2.6s ease-out infinite;
      z-index: -1;
    }

    @keyframes wa-pulse {
      from {
        transform: scale(1);
        opacity: 0.55;
      }
      to {
        transform: scale(1.75);
        opacity: 0;
      }
    }

    @keyframes wa-in {
      from {
        transform: scale(0) rotate(-90deg);
      }
    }
  `,
})
export class WhatsappFloat {
  protected readonly url = whatsappUrl();
}
