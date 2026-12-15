import { ChangeDetectionStrategy, Component, input } from '@angular/core';

export type IconName =
  | 'anchor'
  | 'helm'
  | 'compass'
  | 'scissors'
  | 'razor'
  | 'steam'
  | 'star'
  | 'clock'
  | 'pin'
  | 'phone'
  | 'calendar'
  | 'arrow-right'
  | 'chevron-left'
  | 'chevron-right'
  | 'quote'
  | 'billiard'
  | 'gamepad'
  | 'beer'
  | 'snowflake'
  | 'users'
  | 'check'
  | 'camera'
  | 'route'
  | 'wifi'
  | 'parking'
  | 'accessibility'
  | 'cash'
  | 'card'
  | 'pix'
  | 'scroll'
  | 'droplet'
  | 'gift'
  | 'sparkle'
  | 'whatsapp'
  | 'instagram'
  | 'facebook';

/**
 * Ícones em traço fino, no estilo gravura náutica.
 * Uso: <app-icon name="anchor" />  (tamanho = font-size; cor = currentColor)
 */
@Component({
  selector: 'app-icon',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { 'aria-hidden': 'true' },
  styles: `
    :host {
      display: inline-block;
      flex-shrink: 0;
      width: 1em;
      height: 1em;
      line-height: 0;
    }
    svg {
      width: 100%;
      height: 100%;
      overflow: visible;
    }
  `,
  template: `
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      stroke-width="1.6"
      stroke-linecap="round"
      stroke-linejoin="round"
      focusable="false"
    >
      @switch (name()) {
        @case ('anchor') {
          <circle cx="12" cy="4.5" r="2" />
          <path d="M12 6.5V21M8 9.5h8" />
          <path d="M4 13.5c0 4.2 3.6 7.5 8 7.5s8-3.3 8-7.5" />
          <path d="M2.4 15.2 4 13.5l1.7 1.6M18.3 15.1l1.7-1.6 1.6 1.7" />
        }
        @case ('helm') {
          <circle cx="12" cy="12" r="6.2" />
          <circle cx="12" cy="12" r="2" />
          <path
            d="M12 1.5V10M12 14v8.5M1.5 12H10M14 12h8.5M4.6 4.6l6 6M13.4 13.4l6 6M19.4 4.6l-6 6M10.6 13.4l-6 6"
          />
        }
        @case ('compass') {
          <circle cx="12" cy="12" r="10" />
          <path d="M12 4.5 14 12l-2 7.5-2-7.5z" />
          <path d="M12 4.5 14 12h-4z" fill="currentColor" />
          <path d="M4.5 12 12 10l7.5 2-7.5 2z" />
        }
        @case ('scissors') {
          <circle cx="6" cy="6" r="3" />
          <circle cx="6" cy="18" r="3" />
          <path d="M20 4 8.1 15.9M14.5 14.5 20 20M8.1 8.1 12 12" />
        }
        @case ('razor') {
          <path d="M11.5 7.5 3.2 15.8a1.5 1.5 0 0 0 0 2.1l2.9 2.9a1.5 1.5 0 0 0 2.1 0l8.3-8.3" />
          <path d="M6.5 14.5 11 10" />
          <path d="m14 10 6.6-6.6" stroke-width="2.6" />
          <circle cx="14" cy="10" r="1" fill="currentColor" />
        }
        @case ('steam') {
          <path d="M3 13.5h18" />
          <path d="M4.5 13.5a7.5 6.5 0 0 0 15 0" />
          <path
            d="M8 2.8c-1.2 1.3 1.2 2.4 0 3.7s1.2 2.4 0 3.7M12 1.8c-1.2 1.3 1.2 2.4 0 3.7s1.2 2.4 0 3.7M16 2.8c-1.2 1.3 1.2 2.4 0 3.7s1.2 2.4 0 3.7"
          />
        }
        @case ('star') {
          <path
            d="m12 2.5 2.9 6 6.6.8-4.9 4.5 1.3 6.5L12 17l-5.9 3.3 1.3-6.5-4.9-4.5 6.6-.8z"
            fill="currentColor"
            stroke="none"
          />
        }
        @case ('clock') {
          <circle cx="12" cy="12" r="9.5" />
          <path d="M12 6.5V12l3.5 2.5" />
        }
        @case ('pin') {
          <path d="M12 21.5s-7-6.2-7-11.5a7 7 0 0 1 14 0c0 5.3-7 11.5-7 11.5z" />
          <circle cx="12" cy="10" r="2.5" />
        }
        @case ('phone') {
          <path
            d="M5 3.5h3.5l1.8 4.5-2.3 1.5a11 11 0 0 0 6.5 6.5l1.5-2.3 4.5 1.8V19a2 2 0 0 1-2 2A16.5 16.5 0 0 1 3 5.5a2 2 0 0 1 2-2z"
          />
        }
        @case ('calendar') {
          <rect x="3.5" y="5" width="17" height="15.5" rx="2" />
          <path d="M3.5 10h17M8 3v4M16 3v4" />
        }
        @case ('arrow-right') {
          <path d="M4 12h15M13.5 6.5 19 12l-5.5 5.5" />
        }
        @case ('chevron-left') {
          <path d="m15 5-7 7 7 7" />
        }
        @case ('chevron-right') {
          <path d="m9 5 7 7-7 7" />
        }
        @case ('quote') {
          <path
            d="M10 6.5C6.5 7.5 4 10.4 4 14.2V19h6v-6H7.2c.3-2 1.6-3.6 3.6-4.3zM20 6.5c-3.5 1-6 3.9-6 7.7V19h6v-6h-2.8c.3-2 1.6-3.6 3.6-4.3z"
            fill="currentColor"
            stroke="none"
          />
        }
        @case ('billiard') {
          <circle cx="12" cy="12" r="9.5" />
          <circle cx="12" cy="10.5" r="4" />
          <circle cx="12" cy="9.3" r="1.1" />
          <circle cx="12" cy="11.9" r="1.4" />
        }
        @case ('gamepad') {
          <path
            d="M7 7.5h10a4.5 4.5 0 0 1 4.4 5.4l-.8 4a2.6 2.6 0 0 1-4.6 1.1L14.5 16h-5L8 18a2.6 2.6 0 0 1-4.6-1.1l-.8-4A4.5 4.5 0 0 1 7 7.5z"
          />
          <path d="M7.5 10.5v3M6 12h3" />
          <circle cx="16" cy="11" r=".6" fill="currentColor" />
          <circle cx="17.5" cy="13" r=".6" fill="currentColor" />
        }
        @case ('beer') {
          <path d="M5 8h10v12a1.5 1.5 0 0 1-1.5 1.5h-7A1.5 1.5 0 0 1 5 20z" />
          <path d="M15 10.5h2.5a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2H15" />
          <path d="M5 8a2.5 2.5 0 0 1 2.6-4.2 3 3 0 0 1 4.9 0A2.4 2.4 0 0 1 15 8" />
          <path d="M8.5 11.5v6.5M11.5 11.5v6.5" />
        }
        @case ('snowflake') {
          <path
            d="M12 2.5v19M3.8 7.2l16.4 9.6M3.8 16.8l16.4-9.6M9.5 4 12 6.5 14.5 4M9.5 20l2.5-2.5 2.5 2.5"
          />
        }
        @case ('users') {
          <circle cx="9" cy="7.5" r="3.2" />
          <path d="M3 20.5a6 6 0 0 1 12 0" />
          <circle cx="17.5" cy="10" r="2.3" />
          <path d="M15.6 14.6A4.5 4.5 0 0 1 21.5 19" />
        }
        @case ('check') {
          <path d="m5 12.5 4.5 4.5L19 7.5" />
        }
        @case ('camera') {
          <path
            d="M4 7.5h3l1.5-2.5h7L17 7.5h3a1.5 1.5 0 0 1 1.5 1.5v9.5A1.5 1.5 0 0 1 20 20H4a1.5 1.5 0 0 1-1.5-1.5V9A1.5 1.5 0 0 1 4 7.5z"
          />
          <circle cx="12" cy="13.5" r="3.8" />
        }
        @case ('route') {
          <circle cx="5.5" cy="18.5" r="2.5" />
          <path
            d="M8 18.5h7.5a3.5 3.5 0 0 0 0-7h-7a3.5 3.5 0 0 1 0-7H16"
            stroke-dasharray="2 2.4"
          />
          <path d="m15.5 2 3 2.5-3 2.5" />
        }
        @case ('wifi') {
          <path
            d="M2.5 9.2a13.5 13.5 0 0 1 19 0M5.6 12.4a9 9 0 0 1 12.8 0M8.7 15.6a4.6 4.6 0 0 1 6.6 0"
          />
          <circle cx="12" cy="19" r="1.2" fill="currentColor" stroke="none" />
        }
        @case ('parking') {
          <rect x="3.5" y="3.5" width="17" height="17" rx="3" />
          <path d="M9.5 17V7.5h3.3a3 3 0 0 1 0 6H9.5" />
        }
        @case ('accessibility') {
          <circle cx="12" cy="4.6" r="1.9" />
          <path d="M4.5 8.6 12 10l7.5-1.4M12 10v4.6M12 14.6 8.6 21M12 14.6l3.4 6.4" />
        }
        @case ('cash') {
          <rect x="2.5" y="6.5" width="19" height="11" rx="1.5" />
          <circle cx="12" cy="12" r="2.7" />
          <path d="M6 9.5v5M18 9.5v5" />
        }
        @case ('card') {
          <rect x="2.5" y="5.5" width="19" height="13" rx="2" />
          <path d="M2.5 9.8h19M6 15h4.5" />
        }
        @case ('pix') {
          <path d="M12 2.8 21.2 12 12 21.2 2.8 12z" />
          <path d="M7.4 7.4 12 12l4.6-4.6M7.4 16.6 12 12l4.6 4.6" />
        }
        @case ('scroll') {
          <path d="M8 3.5h10.5a2 2 0 0 1 2 2v1.5H16" />
          <path d="M8 3.5a2 2 0 0 0-2 2v13a2 2 0 0 1-2 2h10a2 2 0 0 0 2-2V5.5a2 2 0 0 0-2-2" />
          <path d="M9.5 9h3.5M9.5 12.5h3.5M9.5 16h2.5" />
        }
        @case ('droplet') {
          <path d="M12 2.8s6.5 7 6.5 11.7a6.5 6.5 0 0 1-13 0C5.5 9.8 12 2.8 12 2.8z" />
          <path d="M8.8 14.6a3.3 3.3 0 0 0 3.2 3.2" />
        }
        @case ('sparkle') {
          <path d="M10 3.5 11.7 8.3 16.5 10l-4.8 1.7L10 16.5 8.3 11.7 3.5 10l4.8-1.7z" />
          <path d="M18 14.5l.8 2.2 2.2.8-2.2.8-.8 2.2-.8-2.2-2.2-.8 2.2-.8z" />
        }
        @case ('gift') {
          <rect x="3.5" y="8.5" width="17" height="4" rx="1" />
          <path d="M5 12.5v7.5a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-7.5M12 8.5V21" />
          <path d="M12 8.5S10.8 3.5 8 3.5a2.5 2.5 0 0 0 0 5M12 8.5s1.2-5 4-5a2.5 2.5 0 0 1 0 5" />
        }
        @case ('whatsapp') {
          <path
            fill="currentColor"
            stroke="none"
            d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"
          />
        }
        @case ('instagram') {
          <rect x="3" y="3" width="18" height="18" rx="5" />
          <circle cx="12" cy="12" r="4.2" />
          <circle cx="17.3" cy="6.7" r="1" fill="currentColor" stroke="none" />
        }
        @case ('facebook') {
          <path
            fill="currentColor"
            stroke="none"
            d="M9.101 23.691v-7.98H6.627v-3.667h2.474v-1.58c0-4.085 1.848-5.978 5.858-5.978.401 0 .955.042 1.468.103a8.68 8.68 0 0 1 1.141.195v3.325a8.623 8.623 0 0 0-.653-.036 26.805 26.805 0 0 0-.733-.009c-.707 0-1.259.096-1.675.309a1.686 1.686 0 0 0-.679.622c-.258.42-.374.995-.374 1.752v1.297h3.919l-.386 2.103-.287 1.564h-3.246v8.245C19.396 23.238 24 18.179 24 12.044c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.628 3.874 10.35 9.101 11.647Z"
          />
        }
      }
    </svg>
  `,
})
export class Icon {
  readonly name = input.required<IconName>();
}
