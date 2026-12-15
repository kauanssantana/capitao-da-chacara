import {
  afterNextRender,
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  inject,
  signal,
} from '@angular/core';
import { DomSanitizer } from '@angular/platform-browser';
import { fullAddress, OPENING_HOURS, SITE, whatsappUrl } from '../../data/site.data';
import { OpeningHours } from '../../data/site.models';
import { Icon } from '../../shared/icon/icon';
import { Reveal } from '../../shared/reveal.directive';
import { SectionTitle } from '../../shared/section-title/section-title';

interface Status {
  open: boolean;
  text: string;
}

const DAY_NAMES = ['domingo', 'segunda', 'terça', 'quarta', 'quinta', 'sexta', 'sábado'];
const toMinutes = (hhmm: string) => {
  const [h, m] = hhmm.split(':').map(Number);
  return h * 60 + m;
};

@Component({
  selector: 'app-location',
  imports: [Icon, Reveal, SectionTitle],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './location.html',
  styleUrl: './location.scss',
})
export class LocationSection {
  protected readonly site = SITE;
  protected readonly address = fullAddress;
  protected readonly hours = OPENING_HOURS;
  protected readonly whatsapp = whatsappUrl();
  protected readonly phones = SITE.phones.map((p) => ({
    ...p,
    whatsappUrl: whatsappUrl(undefined, p.whatsapp),
  }));
  protected readonly mapUrl = inject(DomSanitizer).bypassSecurityTrustResourceUrl(
    SITE.maps.embedUrl,
  );

  /** Calculados só no navegador (o HTML é pré-renderizado no build) */
  protected readonly today = signal<number | null>(null);
  protected readonly status = signal<Status | null>(null);

  constructor() {
    const destroyRef = inject(DestroyRef);

    afterNextRender(() => {
      const update = () => {
        const { day, minutes } = nowInSaoPaulo();
        this.today.set(day);
        this.status.set(computeStatus(day, minutes));
      };
      update();
      // quem deixa a aba aberta continua vendo o status certo
      const timer = setInterval(update, 60_000);
      destroyRef.onDestroy(() => clearInterval(timer));
    });
  }

  protected isToday(h: OpeningHours): boolean {
    const d = this.today();
    return d !== null && h.days.includes(d);
  }
}

function nowInSaoPaulo(): { day: number; minutes: number } {
  const parts = new Intl.DateTimeFormat('en-US', {
    timeZone: 'America/Sao_Paulo',
    weekday: 'short',
    hour: '2-digit',
    minute: '2-digit',
    hourCycle: 'h23',
  }).formatToParts(new Date());
  const get = (type: string) => parts.find((p) => p.type === type)?.value ?? '';
  const day = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].indexOf(get('weekday'));
  return { day, minutes: Number(get('hour')) * 60 + Number(get('minute')) };
}

function hoursFor(day: number): OpeningHours | undefined {
  return OPENING_HOURS.find((h) => h.days.includes(day) && h.open && h.close);
}

function computeStatus(day: number, minutes: number): Status {
  const todayHours = hoursFor(day);
  if (
    todayHours &&
    minutes >= toMinutes(todayHours.open!) &&
    minutes < toMinutes(todayHours.close!)
  ) {
    return { open: true, text: `Aberto agora · fecha às ${todayHours.close}` };
  }
  if (todayHours && minutes < toMinutes(todayHours.open!)) {
    return { open: false, text: `Fechado agora · abre hoje às ${todayHours.open}` };
  }
  for (let i = 1; i <= 7; i++) {
    const next = (day + i) % 7;
    const h = hoursFor(next);
    if (h) {
      const when = i === 1 ? 'amanhã' : DAY_NAMES[next];
      return { open: false, text: `Fechado agora · abre ${when} às ${h.open}` };
    }
  }
  return { open: false, text: 'Fechado agora' };
}
